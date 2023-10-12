export default function (plop) {
    // create your generators here
    plop.setGenerator('component', {
        prompts: [{
            type: 'input',
            name: 'name',
            message: 'Component name please'
        }, {
            type: 'list',
            name: 'category',
            choices: ['Layout & Containers', 'Typography', 'Interactive', 'Data Display', 'Navigation', 'Global'],
            message: 'Component category please',
        }],
        actions: [{
            type: 'add',
            path: 'src/components/{{kebabCase name }}/{{kebabCase name }}.ts',
            templateFile: 'plop-templates/component.hbs'
        },
        {
            type: 'add',
            path: 'src/components/{{ kebabCase name  }}/{{ kebabCase name }}.stories.ts',
            templateFile: 'plop-templates/stories.hbs'
        },
        {
            type: 'add',
            path: 'src/components/{{ kebabCase name }}/{{ kebabCase name }}.scss',
            templateFile: 'plop-templates/styles.hbs'
        },
        {
            type: 'append',
            path: 'src/components/index.ts',
            pattern: `/* PLOP_INJECT_IMPORT */`,
            template: `export * from './{{ kebabCase name }}/{{ kebabCase name }}';`
        }
    ]
    });
};