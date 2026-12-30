import i18n from "@/setup/i18n";
import { LANG_VALUE } from "@/common/enum";
import type { Profile } from "@/common/typeInterface";

// 作品集假資料，後端 API 完成後可整支刪除（只有 services/profileService 會用到）
export const createMockProfiles = (lang: string): Profile[] => {
  const t = (key: string) => i18n.global.t(key, {}, { locale: lang as LANG_VALUE });

  return [
    {
      name: t("Profile.All.Resume.name"),
      summary: t("Profile.All.Resume.sum"),
      key: 'web',
      id: 'Resume',
      detail: {
        introduce: t("Profile.All.Resume.int"),
        titlePic: "PicResume/titlePic.png",
        url: '',
        gitHub: 'https://github.com/felicia1910/viteVue3Resume',
        used: [
          { name: 'Ver2.0', work: t("Profile.All.Resume.name"), a: 'https://github.com/felicia1910/Vresume' },
          { name: 'Ver1.0', work: t("Profile.All.Resume.name"), a: 'https://github.com/felicia1910/resume' },
          { name: t("Profile.Datail.FrontEnd"), work: 'Vue3/Vite/TypeScript' },
          { name: t("Profile.Datail.Plugin"), work: 'i18n/element-ui' }
        ],
        pics: [],
        team: null,
        color: {
          pic: [{ style: 'background:#e26660' }, { style: 'background:#3b4372' }],
          text: t("Profile.All.Resume.color")
        },
      }
    },
    {
      name: t("Profile.All.Ccg.name"),
      summary: t("Profile.All.Ccg.sum"),
      key: 'web',
      id: 'Ccg',
      detail: {
        introduce: t("Profile.All.Ccg.int"),
        titlePic: "picCcg/titlePic.png",
        url: 'https://felicia1910.github.io/ViewCCG/#/',
        gitHub: '',
        used: [
          { name: t("Profile.Datail.FrontEnd"), work: 'Vue3/Vite/TypeScript' },
          { name: t("Profile.Datail.Plugin"), work: 'i18n/element-ui' }
        ],
        pics: [
          { name: 'picCcg/1.png', big: 'picCcg/1.png' },
          { name: 'picCcg/2.png', big: 'picCcg/2.png' },
          { name: 'picCcg/3.png', big: 'picCcg/3.png' },
          { name: 'picCcg/4.png', big: 'picCcg/4.png' },
          { name: 'picCcg/5.png', big: 'picCcg/5.png' },
          { name: 'picCcg/6.png', big: 'picCcg/6.png' }
        ],
        team: null,
        color: {
          pic: [],
          text: t("Profile.All.Ccg.color")
        },
      }
    },
    {
      name: t("Profile.All.Yata.name"),
      summary: t("Profile.All.Yata.sum"),
      key: 'web',
      id: 'Yata',
      detail: {
        introduce: t("Profile.All.Yata.int"),
        titlePic: "picYata/titlePic.png",
        url: 'https://felicia1910.github.io/ViewYata-React/',
        gitHub: 'https://github.com/felicia1910/vite-yata-testing',
        used: [
          { name: t("Profile.Datail.Online"), work: 'Yata', a: 'https://eshop.yata.hk/' },
          { name: t("Profile.Datail.FrontEnd"), work: 'React/Redux/Tailwind/Vite/TypeScript/SSR' },
          { name: t("Profile.Datail.BackEnd"), work: 'API' }],
        pics: [],
        team: null,
        color: null,
      }
    },
    //
    {
      name: t("Profile.All.Automated.name"),
      summary: t("Profile.All.Automated.sum"),
      key: 'web',
      id: 'Automated',
      detail: {
        introduce: t("Profile.All.Automated.int"),
        titlePic: "pic10/titlePic1.png",
        url: 'https://felicia1910.github.io/flowCartViewPage/',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.UI"), work: 'Photoshop/Illustrator/XD' },
          { name: t("Profile.Datail.FrontEnd"), work: 'Vue/Vuex/SCSS' },
          { name: t("Profile.Datail.Plugin"), work: 'Bootstrap/diagram-js-minimap/jsplumb/vue-datetime' }],
        pics: [
          { name: 'pic10/smalllPic1-1.png', big: 'pic10/detailPic1-1.png' },
          { name: 'pic10/smalllPic1-2.png', big: 'pic10/detailPic1-2.png' },
          {
            name: 'pic10/smalllPic1-3.png', big: 'pic10/detailPic1-3.png'
          }],
        team: null,
        color: {
          pic: [{ style: 'background:#ffffff' }, { style: 'background:#084172' }, { style: 'background:#c9dbec' }],
          text: t("Profile.All.Automated.color")
        },
      }
    },
    //
    {
      name: t("Profile.All.Form.name"),
      summary: t("Profile.All.Form.sum"),
      key: 'test',
      id: "Form123",
      detail: {
        introduce: t("Profile.All.Form.int"),
        titlePic: 'pic13.png',
        url: 'https://felicia1910.github.io/company-samll-demo-vue3/',
        gitHub: 'https://github.com/felicia1910/company-samll-demo-vue3/tree/gh-pages',
        used: [
          { name: t("Profile.Datail.UI"), work: 'XD' },
          { name: t("Profile.Datail.FrontEnd"), work: 'Vue3 (CDN)' }],
        pics: [],
        team: null,
        color: null,
      }
    },
    //
    {
      name: t("Profile.All.Cloudnifier.name"),
      summary: t("Profile.All.Cloudnifier.sum"),
      key: 'web',
      id: "Cloudnifier",
      detail: {
        introduce: t("Profile.All.Cloudnifier.int"),
        titlePic: 'pic11/titlePic1.png',
        url: 'https://cnfofficialuat.azurewebsites.net/',
        gitHub: 'https://github.com/felicia1910/cloudCompanyDemo',
        used: [
          { name: t("Profile.Datail.UI"), work: 'Photoshop/Illustrator/XD' },
          { name: t("Profile.Datail.FrontEnd"), work: 'Vue/Vuex/SCSS' },
          { name: t("Profile.Datail.Plugin"), work: 'Bootstrap/vue2-google-maps/vue-typer/vue-particles' }],
        pics: [
          { name: 'pic11/smalllPic1-1.png', big: 'pic11/detailPic1-1.png' },
          { name: 'pic11/smalllPic1-2.png', big: 'pic11/detailPic1-2.png' },
          {
            name: 'pic11/smalllPic1-3.png', big: 'pic11/detailPic1-3.png'
          }],
        team: null,
        color: {
          pic: [{ style: 'background:#1f2bd3' }, { style: 'background:#efcf64' }, { style: 'background:#9c0' }],
          text: t("Profile.All.Cloudnifier.color")
        },
      }

    },
    //
    {
      name: t("Profile.All.Chatroom.name"),
      summary: t("Profile.All.Chatroom.sum"),
      key: 'test',
      id: "Chatroom",
      detail: {
        introduce: t("Profile.All.Chatroom.int"),
        titlePic: 'pic13/titlePic1.png',
        url: '',
        gitHub: '',
        used: [
          { name: t("Profile.Datail.UI"), work: 'XD' },
          { name: t("Profile.Datail.FrontEnd"), work: 'HTML/CSS' },
          { name: t("Profile.Datail.BackEnd"), work: 'Node.js' },
          { name: t("Profile.Datail.Plugin"), work: 'Socket.IO' }],
        pics: [],
        team: null,
        color: null,
      }
    },
    //
    {
      name: t("Profile.All.liteOn.name"),
      summary: t("Profile.All.liteOn.sum"),
      key: 'web',
      id: "liteOn",
      detail: {
        introduce: t("Profile.All.liteOn.int"),
        titlePic: 'pic12/titlePic1.png',
        url: 'https://felicia1910.github.io/liteon-view/',
        gitHub: 'https://github.com/felicia1910/liteon-view',
        used: [
          { name: t("Profile.Datail.UI"), work: 'Photoshop/Illustrator' },
          { name: t("Profile.Datail.FrontEnd"), work: 'HTML5/CSS3/JavaScript/SCSS' },
          { name: t("Profile.Datail.Plugin"), work: 'Bootstrap/Lightbox' }
        ],
        pics: [
          { name: 'pic12/smalllPic1-1.png', big: 'pic12/detailPic1-1.png' },
          { name: 'pic12/smalllPic1-2.png', big: 'pic12/detailPic1-2.png' },
          { name: 'pic12/smalllPic1-3.png', big: 'pic12/detailPic1-3.png' }
        ],
        team: null,//#0E6BA7
        color: null,
      }
    },
    //
    {
      name: t("Profile.All.AnimalSINGLE50.name"), summary: t("Profile.All.AnimalSINGLE50.sum"), key: 'web',
      id: "AnimalSINGLE50",
      detail: {
        introduce: t("Profile.All.AnimalSINGLE50.int"),
        titlePic: 'pic1/titlePic1.png',
        url: 'https://felicia1910.github.io/personal_practice/index.html',
        gitHub: 'https://github.com/felicia1910/personal_practice',
        used: [
          { name: t("Profile.Datail.UI"), work: 'Photoshop/Illustrator' },
          { name: t("Profile.Datail.FrontEnd"), work: 'HTML5/CSS3/JavaScript' },
          { name: t("Profile.Datail.Plugin"), work: 'Bootstrap/Lightbox' }],
        pics: [
          { name: 'pic1/smalllPic1-1.png', big: 'pic1/detailPic1-1.png' },
          { name: 'pic1/smalllPic1-2.png', big: 'pic1/detailPic1-2.png' },
          { name: 'pic1/smalllPic1-3.png', big: 'pic1/detailPic1-3.png' }
        ],
        team: null,
        color: {
          pic: [{ style: 'background:#9c40ab' }, { style: 'background:#a2c0e8' }, { style: 'background:#ffffff' }],
          text: t("Profile.All.AnimalSINGLE50.color")
        },
      }
    },
    {
      name: t("Profile.All.WooderfulLife.name"), summary: t("Profile.All.WooderfulLife.sum"), key: 'web',
      id: "WooderfulLife",
      detail: {
        introduce: t("Profile.All.WooderfulLife.int"),
        titlePic: 'pic2/titlePic1.png',
        url: '',
        gitHub: '',
        used: [
          { name: t("Profile.Datail.UI"), work: 'Photoshop/Illustrator/Zeplin' },
          { name: t("Profile.Datail.FrontEnd"), work: 'React/SCSS' },
          { name: t("Profile.Datail.BackEnd"), work: 'PHP/MySQL' },
        ],
        pics: [
          { name: 'pic2/smalllPic2-1.png', big: 'pic2/detailPic2-1.png' },
          { name: 'pic2/smalllPic2-2.png', big: 'pic2/detailPic2-2.png' },
          { name: 'pic2/smalllPic2-3.png', big: 'pic2/detailPic2-3.png' },
          { name: 'pic2/smalllPic2-4.png', big: 'pic2/detailPic2-4.png' },
          { name: 'pic2/smalllPic2-5.png', big: 'pic2/detailPic2-5.png' },
          { name: 'pic2/smalllPic2-6.png', big: 'pic2/detailPic2-6.png' },
        ],
        team: {
          title: t("Profile.Datail.Team"),
          li: [
            { name: t("Profile.Datail.UI"), work: t("Profile.All.WooderfulLife.teamUi") },
            { name: t("Profile.Datail.FrontEnd"), work: t("Profile.All.WooderfulLife.teamFrontEnd") },
            { name: t("Profile.Datail.BackEnd"), work: t("Profile.All.WooderfulLife.teamBackEnd") },
          ]
        },
        color: {
          pic: [{ style: 'background:#eeeeee' }, { style: 'background:#e8aa67' }, { style: 'background:#88a044' }, { style: 'background:#606060' }],
          text: t("Profile.All.WooderfulLife.color")
        },

      }
    },
    {
      name: t("Profile.All.Manager.name"), summary: t("Profile.All.Manager.sum"), key: 'cob',
      id: "Manager",
      detail: {
        introduce: t("Profile.All.Manager.int"),
        titlePic: 'pic3/titlePic3.png',
        url: 'https://felicia1910.github.io/imitateSmallWeb',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.Imitate"), work: t("Profile.All.Manager.name"), a: 'https://edm.managertoday.com.tw/lead/?_ga=2.61159720.587748734.1544692507-1192771633.1532401977' },
          { name: t("Profile.Datail.FrontEnd"), work: 'HTML5/CSS3' }],
        pics: null,
        team: null,
        color: null,
      }
    },
    {
      name: t("Profile.All.GravityDaze.name"), summary: t("Profile.All.GravityDaze.sum"), key: 'cob',
      id: "GravityDaze",
      detail: {
        introduce: t("Profile.All.GravityDaze.int"),
        titlePic: 'pic4/titlePic4.png',
        url: 'https://felicia1910.github.io/ps4girl/',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.Imitate"), work: 'GravityDaze', a: 'https://www.jp.playstation.com/scej/title/gravitydaze/' },
          { name: t("Profile.Datail.FrontEnd"), work: 'HTML5/CSS3' }],
        pics: null,
        team: null,
        color: null,
      }
    },
    {
      name: t("Profile.All.Livetools.name"), summary: t("Profile.All.Livetools.sum"), key: 'cob',
      id: "Livetools",
      detail: {
        introduce: t("Profile.All.Livetools.int"),
        titlePic: 'pic5.png',
        url: 'https://felicia1910.github.io/UISmall/',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.Imitate"), work: 'livetools', a: 'http://livetools.uiparade.com/' },
          { name: t("Profile.Datail.FrontEnd"), work: 'HTML5/CSS3' }],
        pics: null,
        team: null,
        color: null,
      }
    },
    {
      name: t("Profile.All.WheatherBox.name"), summary: t("Profile.All.WheatherBox.sum"), key: 'test',
      id: "WheatherBox",
      detail: {
        introduce: t("Profile.All.WheatherBox.int"),
        titlePic: 'pic6.png',
        url: 'https://codepen.io/geladaa/full/NMEJbE',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.FrontEnd"), work: 'Pug/Sass/jQuery' }
        ],
        pics: null,
        team: null,
        color: null,
      }
    },
    {
      name: t("Profile.All.Phone.name"), summary: t("Profile.All.Phone.sum"), key: 'test',
      id: "Phone",
      detail: {
        introduce: t("Profile.All.Phone.int"),
        titlePic: 'pic7.png',
        url: 'https://codepen.io/geladaa/full/qKyqyv/',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.FrontEnd"), work: 'Pug/Sass/jQuery' }
        ],
        pics: null,
        team: null,
        color: null,
      }
    },
    {
      name: t("Profile.All.AppDesign.name"), summary: t("Profile.All.AppDesign.sum"), key: 'ui',
      id: "AppDesign",
      detail: {
        introduce: t("Profile.All.AppDesign.int"),
        titlePic: 'pic8/titlePic8.png',
        url: '',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.UI"), work: 'Photoshop/Illustrator/XD' },
        ],
        pics: [
          { name: 'pic8/page1.jpg', big: 'pic8/small/page1.jpg' },
          { name: 'pic8/page2.jpg', big: 'pic8/small/page2.jpg' },
          { name: 'pic8/page3.jpg', big: 'pic8/small/page3.jpg' },
          { name: 'pic8/page4.jpg', big: 'pic8/small/page4.jpg' },
          { name: 'pic8/page5.jpg', big: 'pic8/small/page5.jpg' },
          { name: 'pic8/page6.jpg', big: 'pic8/small/page6.jpg' },
        ],
        team: null,
        color: null,
      }
    },
    {
      name: t("Profile.All.Graphic.name"), summary: t("Profile.All.Graphic.sum"), key: 'ui',
      id: "Graphic",
      detail: {
        introduce: t("Profile.All.Graphic.int"),
        titlePic: 'pic9/titlePic9.png',
        url: 'https://docs.google.com/presentation/d/1-62LxyxFSpD3If6tsD1BajMoPI5L7cr3mgKqjzhrJV4/edit#slide=id.p',
        gitHub: null,
        used: [
          { name: t("Profile.Datail.UI"), work: `Photoshop/Illustrator/${t("Profile.Datail.Photography")}` },
        ],
        pics: [
          { name: 'pic9/pic9-1.jpg', big: 'pic9/pic9-1.jpg' },
          { name: 'pic9/pic9-2.jpg', big: 'pic9/pic9-2.jpg' },
          { name: 'pic9/pic9-3.jpg', big: 'pic9/pic9-3.jpg' },
          { name: 'pic9/pic9-4.jpg', big: 'pic9/pic9-4.jpg' },
          { name: 'pic9/pic9-5.jpg', big: 'pic9/pic9-5.jpg' },
          { name: 'pic9/pic9-6.jpg', big: 'pic9/pic9-6.jpg' },
        ],
        team: null,
        color: null,
      }
    }
  ];
};
