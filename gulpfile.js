var gulp = require('gulp');
var webpack = require('webpack');
var elasticlunr = require('elasticlunr');
var glob = require('glob');
var fs = require('fs');
var path = require('path');
var spawn = require('child_process').spawn;
var runSequence = require('gulp4-run-sequence');

var configRegex = /\[(.*)\]/;

var tsOptions = {
    outDir: './dist/',
    sourceMap: true,
    noImplicitAny: false,
    module: 'commonjs',
    target: 'es5',
    jsx: 'react',
    skipLibCheck: true,
    lib: ['es5', 'es6', 'es2015.promise', 'dom']
};

var webpackConfig = {
    mode: 'development',
    entry: {
        bundle: './src/common/index.js'
    },
    optimization: {
        splitChunks: {
            cacheGroups: {
                vendor: {
                    test: /node_modules/,
                    chunks: 'initial',
                    name: 'common',
                    priority: 10,
                    enforce: true
                }
            }
        },
        runtimeChunk: false
    },
    output: {
        filename: function (chunkData) {
            return chunkData.chunk.name === 'common' ? 'common.bundle.js' : 'bundle.js';
        },
        path: path.join(__dirname, 'dist')
    },
    module: {
        rules: [
            {
                test: /\.css$/,
                use: [
                    'style-loader',
                    { loader: 'css-loader', options: { importLoaders: 1, url: false } }
                ]
            }
        ]
    }
};

function isNullOrUndefined(value) {
    return value === undefined || value === null;
}

function isObject(obj) {
    return !isNullOrUndefined(obj) && obj.constructor === {}.constructor;
}

function extend(result, first, second) {
    result = result || {};
    [first, second].forEach(function (obj) {
        if (!obj) {
            return;
        }
        Object.keys(obj).forEach(function (key) {
            if (isObject(obj[key])) {
                result[key] = extend({}, isObject(result[key]) ? result[key] : {}, obj[key]);
            } else {
                result[key] = obj[key];
            }
        });
    });
    return result;
}

/**
 * Compile the TypeScript sources (src/**) to JavaScript next to the source files.
 */
gulp.task('scripts', function (done) {
    var ts = require('gulp-typescript');
    var tsProject = ts.createProject(tsOptions, { typescript: require('typescript') });
    var failed = false;
    var tsResult = gulp.src(['./src/**/*.ts', './src/**/*.tsx'], { base: '.' })
        .pipe(tsProject())
        .on('error', function () { failed = true; });
    tsResult.js.pipe(gulp.dest('./'))
        .on('end', function () {
            // Type errors are reported by gulp-typescript; emitted JavaScript is still usable.
            if (failed) {
                console.warn('TypeScript reported errors (see above); continuing with the emitted output.');
            }
            done();
        });
});

/**
 * Merge every locale.json into src/common/locale-string.ts
 */
gulp.task('create-locale', function (done) {
    var localeJson = glob.sync('./src/**/locale.json');
    // Default strings used by the sample browser's grid (api table).
    var obj = { en: { grid: { EmptyRecord: 'No records to display' } } };
    for (var i = 0; i < localeJson.length; i++) {
        obj = extend({}, obj, JSON.parse(fs.readFileSync(localeJson[i])));
    }
    fs.writeFileSync('./src/common/locale-string.ts', 'export let Locale: Object=' + JSON.stringify(obj) + ';');
    done();
});

/**
 * Prepare the CLDR files imported by the sample browser from the cldr-data package.
 */
gulp.task('create-cldr', function (done) {
    var cldrRoot = path.dirname(require.resolve('cldr-data/package.json'));
    var outputRoot = './src/common/cldr-data';
    var locales = ['de', 'ar', 'fr-CH', 'en', 'zh'];

    function merge(target, source) {
        Object.keys(source).forEach(function (key) {
            var value = source[key];
            if (value && typeof value === 'object' && !Array.isArray(value)) {
                target[key] = merge(target[key] && typeof target[key] === 'object' ? target[key] : {}, value);
            } else {
                target[key] = value;
            }
        });
        return target;
    }

    var supplemental = path.join(outputRoot, 'supplemental');
    fs.mkdirSync(supplemental, { recursive: true });
    ['numberingSystems.json', 'currencyData.json'].forEach(function (file) {
        fs.copyFileSync(path.join(cldrRoot, 'supplemental', file), path.join(supplemental, file));
    });

    locales.forEach(function (locale) {
        var sourceDir = path.join(cldrRoot, 'main', locale);
        var combined = { main: {} };
        fs.readdirSync(sourceDir).filter(function (file) {
            return /\.json$/.test(file);
        }).sort().forEach(function (file) {
            merge(combined, JSON.parse(fs.readFileSync(path.join(sourceDir, file), 'utf8')));
        });
        var outputDir = path.join(outputRoot, 'main', locale);
        fs.mkdirSync(outputDir, { recursive: true });
        fs.writeFileSync(path.join(outputDir, 'all.json'), JSON.stringify(combined, null, 2));
    });
    done();
});

/**
 * Generate theme CSS imports and the ignored HTML entry point used by the local server.
 */
gulp.task('create-browser-assets', function (done) {
    var version = require('@syncfusion/ej2-react-pptxeditor/package.json').version;
    var themeRoot = './styles';
    var themes = {
        'material3': 'material3',
        'bootstrap5': 'bootstrap5.3',
        'fluent2': 'fluent2',
        'tailwind3': 'tailwind3',
        'fluent2-highcontrast': 'fluent2-highcontrast',
        'highcontrast': 'highcontrast',
        'tailwind': 'tailwind',
        'fluent': 'fluent',
        'material3-dark': 'material3-dark',
        'bootstrap5-dark': 'bootstrap5.3-dark',
        'fluent2-dark': 'fluent2-dark',
        'tailwind3-dark': 'tailwind3-dark',
        'tailwind-dark': 'tailwind-dark',
        'fluent-dark': 'fluent-dark'
    };
    fs.mkdirSync(themeRoot, { recursive: true });
    Object.keys(themes).forEach(function (theme) {
        var cssFile = themes[theme];
        var url = 'https://cdn.syncfusion.com/ej2/' + version + '/' + cssFile + '.css';
        fs.writeFileSync(path.join(themeRoot, theme + '.css'), '@import url("' + url + '");');
    });
    fs.copyFileSync('./index.template.html', './index.html');
    done();
});

/**
 * Generate the per-control route files, src/common/all-routes.tsx and the search index
 * from each src/<control>/config.tsx.
 */
gulp.task('generate-router', function (done) {
    var imports = '';
    var compRoutes = '';
    var categories = '{';
    var files = glob.sync('./src/**/config.tsx');
    elasticlunr.clearStopWords();
    var instance = elasticlunr(function () {
        this.addField('component');
        this.addField('name');
        this.setRef('uid');
    });
    var uid = 0;
    var defaultRoute = '';
    var routeTemplate = fs.readFileSync('./src/common/templates/route-template', 'utf8');
    for (var file of files) {
        var localimports = '';
        var routes = '';
        var dir = file.slice(0, file.lastIndexOf('/'));
        var compName = dir.slice(dir.lastIndexOf('/') + 1);
        var componentName = compName.replace(/-/g, '');
        var trimmedFile = JSON.stringify(fs.readFileSync(file, 'utf8')).replace(/\\n|\\r/g, '');
        var routeconfig = '{"value":[' + trimmedFile.match(configRegex)[1] + ']}';
        routeconfig = routeconfig.replace(/'/g, '"');
        var configCollection = JSON.parse(routeconfig).value;
        var category = {};
        for (var configs of configCollection) {
            var sampleName = configs.path.split('/')[1];
            var hasFunctional = fs.existsSync(dir + '/' + sampleName + '-functional.tsx');
            var hasClass = fs.existsSync(dir + '/' + sampleName + '.tsx');
            // Class mode uses a class sample when available and falls back to the functional sample.
            if ((process.argv.indexOf('--class') !== -1 && hasClass) || !hasFunctional) {
                localimports += 'import { ' + configs.component + ' } from \'./' + sampleName + '\';\n';
            } else {
                localimports += 'import ' + configs.component + ' from \'./' + sampleName + '-functional\';\n';
            }
            routes += '         <Route  path=\'/:theme/' + configs.path + '\' Component={ ' + configs.component + ' }/>\n';
            category[sampleName] = {
                'name': configs.name,
                'category': configs.category,
                'hasClassSource': hasClass
            };
            instance.addDoc({
                name: configs.name,
                uid: uid,
                path: configs.path,
                component: configs.path.split('/')[0].replace(/-/g, '')
            });
            uid++;
        }
        category['defaultSample'] = configCollection[0].path;
        defaultRoute = defaultRoute || compName;
        var routeContent = routeTemplate
            .replace(/{{routerimports}}/, localimports)
            .replace(/{{component}}/g, componentName)
            .replace(/{{routes}}/, routes)
            .replace(/{{category}}/, JSON.stringify(category));
        imports += 'import { ' + componentName + 'Routes } from \'../' + dir.split('/')[2] + '/' + componentName + '-routes\';\n';
        categories += '"' + compName + '": ' + JSON.stringify(category) + ',\n';
        compRoutes += '        {' + componentName + 'Routes}\n';
        fs.writeFileSync(dir + '/' + componentName + '-routes.tsx', routeContent);
    }
    categories = categories.slice(0, -2) + '\n}';
    var allroutes = fs.readFileSync('./src/common/templates/route-all-template', 'utf8')
        .replace(/{{imports}}/, imports)
        .replace(/{{routerCollection}}/, compRoutes)
        // The default route in the template is "fluent2/{{component}}/default".
        .replace(/{{component}}/g, defaultRoute)
        .replace(/{{category}}/, categories) + '\nexport let apiList: any = {};';
    fs.writeFileSync('./src/common/all-routes.tsx', allroutes);
    fs.writeFileSync('./src/common/search-index.json', JSON.stringify(instance.toJSON()));
    done();
});

/**
 * Generate the files the sample browser's "Source" tab and "Edit in StackBlitz" button load:
 * <sample>.jsx, <sample>-functional.jsx and the matching *-stack.json files.
 */
gulp.task('generate-samples', function (done) {
    var ts = require('typescript');
    var version = require('@syncfusion/ej2-react-pptxeditor/package.json').version;
    var indexHtml = [
        '<!DOCTYPE html>', '<html>', '<head>',
        '    <title>Syncfusion React Sample</title>',
        '    <meta charset="utf-8" />',
        '    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no" />',
        '    <link href="https://cdn.syncfusion.com/ej2/' + version + '/{{theme}}.css" rel="stylesheet">',
        '    <link href="https://document.syncfusion.com/demos/pptx-editor/react/styles/index.css" rel="stylesheet">',
        '</head>', '',
        '<body class="{{theme}}">',
        '    <div id="sample"></div>',
        '</body>', '</html>'
    ].join('\n');
    var sampleFiles = glob.sync('./src/*/*.tsx').filter(function (f) {
        return !/(config|-routes)\.tsx$/.test(f) && !/\/common\//.test(f);
    });
    sampleFiles.forEach(function (file) {
        var source = fs.readFileSync(file, 'utf8');
        var jsx = ts.transpileModule(source, {
            compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext }
        }).outputText;
        var jsxFile = file.replace(/\.tsx$/, '.jsx');
        fs.writeFileSync(jsxFile, jsx);
        var isFunctional = /-functional\.tsx$/.test(file);
        var name = (jsx.match(/export (?:default|class|function) (?:class )?(\w+)/) || jsx.match(/export default (\w+)/) || [])[1];
        // Remove the sample-browser helper so the exported sample runs on its own.
        var body = jsx
            .replace(/import \{[^}]*\} from '\.\.\/common\/[^']*';\n?/g, '')
            .replace(/\n\s*updateSampleSection\(\);/g, '')
            .replace(/\n\s*updateAISampleSection\(\);/g, '')
            .replace(/export default (\w+);?/, '')
            .replace(/export (class|function) /, '$1 ');
        var indexJs = "import { createRoot } from 'react-dom/client';\nimport './index.css';\n" + body +
            '\ncreateRoot(document.getElementById(\'sample\')).render(' + (name ? '<' + name + ' />' : 'null') + ');\n';
        var sampleCssPath = path.join(path.dirname(file), 'pptx-editor-samples.css');
        var stack = {
            'index.css': fs.existsSync(sampleCssPath) ? fs.readFileSync(sampleCssPath, 'utf8') : '',
            'index.html': indexHtml,
            'index.js': indexJs,
            'dependencies': JSON.stringify({
                '@syncfusion/ej2-base': require('@syncfusion/ej2-base/package.json').version,
                '@syncfusion/ej2-react-base': require('@syncfusion/ej2-react-base/package.json').version,
                '@syncfusion/ej2-react-pptxeditor': version
            })
        };
        var sampleDocumentsPath = path.join(path.dirname(file), 'sample-documents.ts');
        if (fs.existsSync(sampleDocumentsPath)) {
            stack['sample-documents.js'] = ts.transpileModule(fs.readFileSync(sampleDocumentsPath, 'utf8'), {
                compilerOptions: {
                    target: ts.ScriptTarget.ES2020,
                    module: ts.ModuleKind.ESNext
                }
            }).outputText;
        }
        fs.writeFileSync(file.replace(/\.tsx$/, '-stack.json'), JSON.stringify(stack));
    });
    done();
});

/**
 * Bundle src/common/index.js into dist/bundle.js and dist/common.bundle.js
 */
gulp.task('bundle', function (done) {
    webpack(webpackConfig, function (err, stats) {
        if (err || stats.hasErrors()) {
            console.error(err || stats.toString({ colors: true, all: false, errors: true }));
            return done(new Error('webpack bundling failed'));
        }
        done();
    });
});

gulp.task('react-build', function (done) {
    runSequence('create-locale', 'create-cldr', 'create-browser-assets', 'generate-router', 'scripts', 'generate-samples', 'bundle', done);
});

gulp.task('build', function (done) {
    // Run in a child process so the larger heap size applies.
    var child = spawn(process.execPath,
        ['--max-old-space-size=4096', require.resolve('gulp/bin/gulp.js'), 'react-build'],
        { stdio: 'inherit' });
    child.on('exit', function (code) {
        if (code !== 0) {
            process.exit(code);
        }
        done();
    });
});

gulp.task('serve-max', gulp.series('react-build', function (done) {
    var bs = require('browser-sync').create('PPTX Editor React demos');
    bs.init({
        server: { baseDir: './' },
        // src/common/index.tsx registers /src/service-worker.js, which is not part of the source.
        middleware: [function (req, res, next) {
            if (req.url.split('?')[0] === '/src/service-worker.js') {
                res.setHeader('Content-Type', 'application/javascript');
                return res.end('/* no-op service worker */');
            }
            next();
        }],
        port: 3000,
        host: 'localhost',
        open: 'local',
        ui: false,
        notify: false
    }, done);
}));

gulp.task('serve', function (done) {
    var child = spawn(process.execPath,
        ['--max-old-space-size=8192', require.resolve('gulp/bin/gulp.js'), 'serve-max'],
        { stdio: 'inherit' });
    child.on('exit', function (code) {
        done(code ? new Error('gulp serve-max exited with code ' + code) : undefined);
    });
});
