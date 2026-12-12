const tools = require('./tools');

const googleAnalyticsId = (process.env.ENABLE_GA  === '1') ? process.env.GAID_PRIBEHYIMPERIASRD : '';

let chapters = [
    {
        text: '1. Příběhy Impéria',
        link: '/pravidla/01-pribehy-imperia',
    },
    {
        text: '2. Úvod do hry',
        link: '/pravidla/02-uvod-do-hry',
    },
    {
        text: '3. Tvorba hry',
        link: '/pravidla/03-tvorba-hry',
    },
    {
        text: '4. Tvorba postavy',
        link: '/pravidla/04-tvorba-postavy',
    },
    {
        text: '5. Hraní hry',
        link: '/pravidla/05-hrani-hry',
    },
    {
        text: '6. Život v Impériu',
        link: '/pravidla/06-zivot-v-imperiu',
    },
    {
        text: '7. Spojené království',
        link: '/pravidla/07-spojene-kralovstvi',
    },
    {
        text: '8. Cestovatelův průvodce',
        link: '/pravidla/08-cestovateluv-pruvodce',
    },
    {
        text: '9. Vyprávění a příběhy',
        link: '/pravidla/09-vypraveni-a-pribehy',
    },
    {
        text: '10. Stíny Londýna',
        link: '/pravidla/10-stiny-londyna',
    },
    {
        text: 'Záznamové archy',
        link: '/pravidla/11-zaznamove-archy',
    },
];
let config = {
    title: 'Příběhy Impéria SRD',
    description: 'Příběhy Impéria SRD',
    googleAnalyticsId: googleAnalyticsId,
    navbar: [
        {
            text: 'Kapitoly',
            children: tools.linksAddHtml(chapters)
        },
        tools.sharedTemplateDalsiSrd('pribehyimperiasrd'),
        tools.sharedTemplateD20cz(),
    ],
    sidebar: {
        '/': [
            tools.expandBook('Příběhy Impéria', 'pravidla', [
                '01-pribehy-imperia.md',
                '02-uvod-do-hry.md',
                '03-tvorba-hry.md',
                '04-tvorba-postavy.md',
                '05-hrani-hry.md',
                '06-zivot-v-imperiu.md',
                '07-spojene-kralovstvi.md',
                '08-cestovateluv-pruvodce.md',
                '09-vypraveni-a-pribehy.md',
                '10-stiny-londyna.md',
                '11-zaznamove-archy.md',
            ]),
            tools.sharedTemplateOSrd(),
        ]
    }

};

module.exports = config
