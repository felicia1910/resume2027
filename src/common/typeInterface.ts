
//++++++++++++++++++++++++++++++++++
//共用類型規則
//++++++++++++++++++++++++++++++++++

export type RouterData = {
  ch: string;
  en: string;
  name: string,
}

export type DropItems = {
  [x: string]: any;
  id: number | string;
  name: any;
  text?: string;
};

export type ProfilePic = { name: string, big: string }

export type Profile = {
  id: string,
  name: string,
  summary: string,
  key: string,
  detail: {
    introduce: string,
    titlePic: string,
    url: string,
    gitHub: null | string,
    used: { name: string, work: string, a?: string }[],
    pics: null | ProfilePic[],
    team: null | {
      title: string,
      li: { name: string, work: string }[]
    },
    color: null | {
      pic: { style: string }[],
      text: string
    },
  }
}
