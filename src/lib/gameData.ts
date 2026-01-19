export type Choice = {
  text: string;
  nextScene: string;
  points: number;
};

export type Scene = {
  id: string;
  speaker: string;
  text: string;
  characterImage?: string;
  backgroundImage?: string;
  choices?: Choice[];
  nextScene?: string;
  isQTE?: boolean;
  failureScene?: string;
  shake?: boolean;
};

export const GAME_SCRIPT: Record<string, Scene> = {
  start: {
    id: "start",
    speaker: "???",
    text: "ここは…鹿鳴館？ 私はいつの間に明治時代へ…？",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "ito_intro_1",
  },
  ito_intro_1: {
    id: "ito_intro_1",
    speaker: "？？？",
    text: "「おい、そこで何をしている。ここは貴殿のような女子（おなご）が一人で歩き回る場所ではないぞ」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "ito_intro_2",
    shake: true,
  },
  ito_intro_2: {
    id: "ito_intro_2",
    speaker: "伊藤博文",
    text: "「ふむ…見慣れぬ格好だが、その瞳。ただ者ではないな。私は伊藤博文。初代内閣総理大臣を務めている」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    choices: [
      { text: "「憲法制定、お疲れ様です！」", nextScene: "ito_qte_trigger", points: 10 },
      { text: "「初代…すごいですね」", nextScene: "ito_neutral", points: 5 },
    ],
  },
  ito_qte_trigger: {
    id: "ito_qte_trigger",
    speaker: "伊藤博文",
    text: "「おお、分かってくれるか！今まさに、憲法の草案を練り上げているところなのだ。貴殿にも手伝ってもらおう！」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "ito_qte_action",
  },
  ito_qte_action: {
    id: "ito_qte_action",
    speaker: "システム",
    text: "【急転直下QTE】画面中央の『筆』を素早くクリックせよ！",
    backgroundImage: "/assets/meiji_palace_bg.png",
    isQTE: true,
    nextScene: "ito_qte_success",
    failureScene: "ito_qte_failure",
  },
  ito_qte_success: {
    id: "ito_qte_success",
    speaker: "伊藤博文",
    text: "「見事だ！この流れるような筆さばき…君こそが私の求めていた『編纂の女神』だ！」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "kuroda_intro_1",
    shake: true,
  },
  ito_qte_failure: {
    id: "ito_qte_failure",
    speaker: "伊藤博文",
    text: "「あああ！インクが憲法の草案に！これではまた最初から書き直しではないか！……帰れ！」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "game_over_ito",
  },
  game_over_ito: {
    id: "game_over_ito",
    speaker: "システム",
    text: "【不敬罪エンド】あなたは憲法草案を汚した罪で、永久に鹿鳴館から追放された……。",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "start",
    shake: true,
  },
  ito_like: {
    id: "ito_like",
    speaker: "伊藤博文",
    text: "「ほう、大日本帝国憲法を知っているのか。苦労を分かってくれる者がいるとは…嬉しいものだ。これからの日本を共に創っていかないか？」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "kuroda_intro_1",
  },
  ito_neutral: {
    id: "ito_neutral",
    speaker: "伊藤博文",
    text: "「ははは、そう畏まるな。私はただの政治家だ。さて、あちらに気性の荒い男が待っているようでな」",
    characterImage: "/assets/ito_hirobumi.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "kuroda_intro_1",
  },
  kuroda_intro_1: {
    id: "kuroda_intro_1",
    speaker: "黒田清隆",
    text: "「伊藤！ 憲法も大事だが、開拓使のことも忘れちゃ困るな！ …ほう、その娘は？」",
    characterImage: "/assets/kuroda_kiyotaka.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "kuroda_intro_2",
  },
  kuroda_intro_2: {
    id: "kuroda_intro_2",
    speaker: "黒田清隆",
    text: "「俺は黒田清隆だ。北海道の開拓に命を懸けてきた。おい、官有物払下げの件で世間が騒がしいが…お前はどう思う？」",
    characterImage: "/assets/kuroda_kiyotaka.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    choices: [
      { text: "「開拓への情熱は素晴らしいと思います」", nextScene: "kuroda_like", points: 10 },
      { text: "「払い下げは少し強引すぎませんか？」", nextScene: "kuroda_dislike", points: 0 },
    ],
  },
  kuroda_like: {
    id: "kuroda_like",
    speaker: "黒田清隆",
    text: "「がはは！ 分かってくれるか。お前のような肝の据わった娘は嫌いじゃないぞ」",
    characterImage: "/assets/kuroda_kiyotaka.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "yamagata_intro_1",
  },
  kuroda_dislike: {
    id: "kuroda_dislike",
    speaker: "黒田清隆",
    text: "「ケッ、お前も新聞記者と同じようなことを言うのか。…まあいい、山県の小言を聞くよりはマシだ」",
    characterImage: "/assets/kuroda_kiyotaka.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "yamagata_intro_1",
  },
  yamagata_intro_1: {
    id: "yamagata_intro_1",
    speaker: "山県有朋",
    text: "「騒がしいですね、黒田殿。国を治めるには、情熱よりも規律です」",
    characterImage: "/assets/yamagata_aritomo.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "yamagata_intro_2",
  },
  yamagata_intro_2: {
    id: "yamagata_intro_2",
    speaker: "山県有朋",
    text: "「私は山県有朋。徴兵令や地方制度の確立に尽力してきました。あなたは…この国に『秩序』が必要だと思いますか？」",
    characterImage: "/assets/yamagata_aritomo.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    choices: [
      { text: "「強固な軍隊と制度こそが国を守ります」", nextScene: "yamagata_like", points: 10 },
      { text: "「もっと民衆の自由を大切にすべきです」", nextScene: "yamagata_dislike", points: 0 },
    ],
  },
  yamagata_like: {
    id: "yamagata_like",
    speaker: "山県有朋",
    text: "「賢明な判断です。あなたとは、深い話が出来そうですね。私の理想とする日本を、隣で見届けてほしい」",
    characterImage: "/assets/yamagata_aritomo.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "ending",
  },
  yamagata_dislike: {
    id: "yamagata_dislike",
    speaker: "山県有朋",
    text: "「自由、ですか…。理想だけでは国は守れませんが。まあ、あなたのその真直ぐな瞳は、嫌いではありません」",
    characterImage: "/assets/yamagata_aritomo.png",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "ending",
  },
  ending: {
    id: "ending",
    speaker: "システム",
    text: "彼らとの出会いが、あなたの運命を大きく変えていく…。物語はまだ始まったばかりです。",
    backgroundImage: "/assets/meiji_palace_bg.png",
    nextScene: "start",
  },
};
