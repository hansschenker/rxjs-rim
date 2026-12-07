import { defineConfig } from 'vitepress';
export default defineConfig({
  title: 'RxJS RIM',
  description: 'From Business BDD to the RxJS Knowledge Graph',
  base: process.env.RIM_BASE || '/',
  cleanUrls: false,
  ignoreDeadLinks: [/rim-explorer\.html$/],
  themeConfig: {
    nav: [{text:'Guide',link:'/guide'},{text:'Reference cases',link:'/cases'},{text:'Explorer',link:'/rim-explorer.html'},{text:'GitHub',link:'https://github.com/hansschenker/rxjs-rim'}],
    sidebar: [{text:'Reactive Intention Model',items:[{text:'Overview',link:'/'},{text:'Architecture',link:'/guide'},{text:'Four reference cases',link:'/cases'},{text:'Verification & provenance',link:'/verification'}]}],
    search:{provider:'local'},
    footer:{message:'A step towards the RxJS Agent · M03',copyright:'Hans Schenker · OpenAI ChatGPT (GPT-6.2)'},
    socialLinks:[{icon:'github',link:'https://github.com/hansschenker/rxjs-rim'}]
  }
});
