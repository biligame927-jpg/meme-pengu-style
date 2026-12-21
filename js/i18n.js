/* Language switcher: English / 简体中文 / 繁體中文.
 * Translates text nodes by their English source text, so config values
 * (name, ticker, chain, contract) and live numbers are never overwritten. */
(function () {
  var KEY = "pengu-lang";
  var LANGS = { "en": "EN", "zh-CN": "简", "zh-TW": "繁" };

  var zhCN = {
    "Token": "代币", "Stats": "数据", "Airdrop": "空投", "Huddle": "企鹅群", "Community": "社区", "Trading": "交易",
    "Trading not open yet": "交易尚未开启",
    "Trading is not open yet": "交易尚未开启",
    "❄️ Community-led meme coin ·": "❄️ 社区主导的 meme 币 ·",
    "made by the community,": "由社区打造，",
    "for the community.": "为社区而生。",
    "A cheerful, community-first meme coin with good vibes at its core — and a": "一个快乐、社区优先的 meme 币，以好氛围为核心，并带来一场",
    "community-led airdrop for 胖企鹅、小企鹅 and 新企鹅 holders": "面向胖企鹅、小企鹅和新企鹅持有者的社区空投",
    "Join community": "加入社区",
    "Contract": "合约地址",
    "Copy": "复制", "Copied": "已复制", "Copied!": "已复制！",
    "Airdrop for penguin NFT holders": "面向企鹅 NFT 持有者的空投",
    "Community-led": "社区主导",
    "Community reach": "社区影响力",
    "Growing together, one meme at a time": "一起成长，从一个表情包开始",
    "X followers update automatically from the bound X account.": "X 关注数会从已绑定的 X 账号自动更新。",
    "TBA": "待公布",
    "X followers": "X 关注数",
    "Community members": "社区成员",
    "Meme & GIF views": "表情包与动图浏览量",
    "Sample data — for preview only": "示例数据，仅供预览",
    "The": "",
    "token": "代币",
    "Meet": "认识",
    ") is a community-led meme coin built around one idea: crypto should be fun, friendly and open to everyone. Our little mascot stands for good vibes, creativity and a community that shows up for each other.": ") 是一个社区主导的 meme 币，围绕一个理念打造：加密世界应该有趣、友好、向所有人开放。我们的小企鹅代表着好氛围、创造力和一个彼此支持的社区。",
    "As a thank-you to one of the most creative communities in crypto, a portion of the supply is planned to be shared with holders of 胖企鹅、小企鹅 and 新企鹅 through a community-led airdrop.": "为了感谢加密世界里最有创造力的社区之一，我们计划通过社区空投，把一部分代币分享给胖企鹅、小企鹅和新企鹅的持有者。",
    "Name": "名称",
    "Chain": "公链",
    "Total supply": "总供应量",
    "Not open yet": "尚未开启",
    "Initiated by": "发起方",
    "Airdrop for": "空投对象",
    "Holders of 胖企鹅、小企鹅 and 新企鹅": "胖企鹅、小企鹅和新企鹅的持有者",
    "DEX on Ethereum": "以太坊 DEX",
    "Coming · trading not open yet": "即将接入 · 交易尚未开启",
    "View": "在 Uniswap 查看",
    "on Uniswap": "",
    "Trading is not open yet and there is no Uniswap pool for": "交易尚未开启，",
    "yet. Please wait for the official announcement before trading.": "的 Uniswap 流动性池尚未建立。请等待官方公告后再进行交易。",
    "Token allocation": "代币分配",
    "Tokenomics →": "代币经济 →",
    "Community airdrop": "社区空投",
    "Liquidity": "流动性",
    "Ecosystem & marketing": "生态与营销",
    "Ecosystem & Marketing": "生态与营销",
    "Community & Airdrop": "社区空投",
    "Team": "团队",
    "On-chain numbers": "链上数据",
    "Holder, burn and supply data will be shown here after launch.": "持有者、销毁和供应量数据将在开放后显示在这里。",
    "holders over time": "持有者变化趋势",
    "Holder chart coming soon": "持有者图表即将上线",
    "holders": "持有者",
    "burned": "已销毁",
    "of total supply": "占总供应量",
    "The contract address is published below. Buying will open later. Do not swap until trading is announced on our official channels.": "合约地址已在下方公布。购买将在之后开放。在官方渠道宣布交易开启之前，请勿进行兑换。",
    "Set up a wallet": "准备钱包",
    "Download a wallet that supports": "下载支持",
    "and keep your recovery phrase private. We will never ask for it.": "的钱包，并妥善保管助记词。我们绝不会向你索要助记词。",
    "Get": "获取",
    "native coin": "原生代币",
    "Buy the native coin of": "在交易所购买",
    "on an exchange and send it to your wallet. Keep a little extra for network fees.": "的原生代币，并转入你的钱包。请多留一点用于支付网络手续费。",
    "Wait for trading to open": "等待交易开启",
    "Trading is not open yet. The official contract address is:": "交易尚未开启。官方合约地址是：",
    "Tokenomics": "代币经济",
    "How": "",
    "is shared": "如何分配",
    "50% community airdrop, 20% liquidity, 20% ecosystem and marketing, and 10% team.": "社区空投 50%，流动性 20%，生态与营销 20%，团队 10%。",
    "Community-led airdrop": "社区空投",
    "for penguin NFT holders": "面向企鹅 NFT 持有者",
    "Our community is planning to airdrop": "我们的社区计划将",
    "to holders of 胖企鹅、小企鹅 and 新企鹅 as a thank-you for the creativity and good vibes they bring to crypto. Details will be announced on our official channels.": "空投给胖企鹅、小企鹅和新企鹅的持有者，感谢他们为加密世界带来的创造力与好氛围。详情将在官方渠道公布。",
    "Status:": "状态：",
    "Coming soon": "即将推出",
    "Snapshot:": "快照：",
    "To be announced": "待公布",
    "Eligibility": "参与资格",
    "Eligibility is based on a snapshot of 胖企鹅、小企鹅 and 新企鹅 holders. The snapshot date will be posted before it is taken.": "参与资格以胖企鹅、小企鹅和新企鹅持有者的快照为准。快照日期会在快照前公布。",
    "How it will work": "空投流程",
    "Follow the announcements": "关注公告",
    "Join our X and Telegram to hear when the snapshot and rules are confirmed.": "关注我们的 X 和 Telegram，了解快照和规则的确认时间。",
    "Snapshot of penguin NFT holders": "企鹅 NFT 持有者快照",
    "Holdings of 胖企鹅、小企鹅 and 新企鹅 are recorded at the announced snapshot date, which will be announced in advance.": "将在事先公布的快照日期记录胖企鹅、小企鹅和新企鹅的持有情况。",
    "Distribution details published": "公布发放详情",
    "How and when": "",
    "is distributed will be explained on our official channels.": "的发放方式和时间将在官方渠道说明。",
    "🛡️ Stay safe:": "🛡️ 安全提示：",
    "We will never ask for your seed phrase or private key, and we will never ask you to sign a transaction to receive the airdrop. Only trust links posted on our official X and Telegram.": "我们绝不会索要你的助记词或私钥，也绝不会要求你签署交易来领取空投。请只信任我们官方 X 和 Telegram 发布的链接。",
    "Community huddle": "社区企鹅群",
    "The huddle is growing": "企鹅群正在壮大",
    "Chubby penguins in every hat, hoodie and hairdo — the community behind": "戴着各种帽子、卫衣和发型的胖企鹅，组成了",
    "Community & ecosystem": "社区与生态",
    "Built by the community": "由社区共建",
    "Memes, art and events made by holders — share yours with us.": "由持有者创作的表情包、艺术作品和活动——欢迎与我们分享你的作品。",
    "Meme contest": "表情包大赛",
    "Community meme challenges with shout-outs for the best entries.": "社区表情包挑战，优秀作品将获得公开推荐。",
    "Fan art": "粉丝创作",
    "Draw our mascot your way and get featured on our channels.": "用你的方式画出我们的吉祥物，作品有机会在我们的渠道展示。",
    "Community events": "社区活动",
    "AMAs, giveaways and holder events hosted by the community.": "由社区举办的 AMA、抽奖和持有者活动。",
    "Merch & collectibles": "周边与收藏品",
    "Ideas for mascot merch and collectibles, shaped by holder votes.": "吉祥物周边与收藏品的创意，由持有者投票决定。",
    "Planned": "计划中",
    "Join the community": "加入社区",
    "About the community": "关于社区",
    "Penguins stick together": "企鹅团结在一起",
    "In the cold, penguins survive by huddling close.": "在寒冷中，企鹅靠紧紧依偎在一起生存。",
    "is built on the same idea: a community-initiated project started by people who love chubby penguins and want to bring more of them together.": "背后也是同样的理念：这是一个由喜爱胖企鹅的人们发起的社区项目，希望让更多胖企鹅聚在一起。",
    "Community-initiated": "社区发起",
    "Started by the community, shaped by the community.": "由社区发起，由社区塑造。",
    "A community thank-you shared with holders of 胖企鹅、小企鹅 and 新企鹅.": "一份分享给胖企鹅、小企鹅和新企鹅持有者的社区谢礼。",
    "Good vibes first": "好氛围优先",
    "Memes, art and events made by holders, for holders.": "由持有者为持有者创作的表情包、艺术作品和活动。",
    "Roadmap": "路线图",
    "Milestones": "里程碑",
    "Dates that are not confirmed yet will be announced on our official channels.": "尚未确定的日期将在官方渠道公布。",
    "✓ Live": "✓ 已上线",
    "Community website": "社区官网",
    "The community website is live, with the official contract address published.": "社区官网已上线，并公布了官方合约地址。",
    "✓ Deployed": "✓ 已部署",
    "Token deployed on": "代币已部署在",
    "is deployed with a fixed total supply of 1,000,000,000.": "已部署，固定总供应量为 1,000,000,000 枚。",
    "⏳ Not open yet": "⏳ 尚未开启",
    "Trading opens": "交易开启",
    "Trading is not open yet. It will be announced on our official channels.": "交易尚未开启，开启时间将在官方渠道公布。",
    "📅 To be announced": "📅 待公布",
    "Airdrop snapshot for penguin NFT holders": "企鹅 NFT 持有者空投快照",
    "The snapshot date for holders of 胖企鹅、小企鹅 and 新企鹅 will be announced.": "胖企鹅、小企鹅和新企鹅持有者的快照日期将另行公布。",
    "🎁 Coming soon": "🎁 即将推出",
    "50% of the supply is allocated to the community airdrop. Distribution details will be published on our official channels.": "总供应量的 50% 分配给社区空投。发放详情将在官方渠道公布。",
    "Pengu at a glance": "Pengu 一览",
    "Everything in one huddle": "关键信息一目了然",
    "The key facts about": "关于",
    ", all in one place.": "的关键信息，都在这里。",
    "Airdrop for holders of": "空投对象（持有者）",
    "Follow on X": "在 X 上关注",
    "Questions from the huddle": "社区常见问题",
    "Can’t find your answer? Ask us on X or Telegram.": "没找到答案？欢迎在 X 或 Telegram 上询问我们。",
    "What is": "什么是",
    ") is a community-led meme coin on": ") 是一个部署在",
    ", made by the community for the community.": "上的社区主导 meme 币，由社区打造，为社区而生。",
    "Who is behind it?": "项目由谁发起？",
    "It is a community-initiated project:": "这是一个社区发起的项目：",
    "Who can receive the airdrop?": "谁可以获得空投？",
    "The community-led airdrop is planned for holders of 胖企鹅、小企鹅 and 新企鹅.": "社区空投计划面向胖企鹅、小企鹅和新企鹅的持有者。",
    "When is the airdrop?": "空投什么时候进行？",
    "The snapshot date will be announced. Timing and distribution details will be announced on our official X and Telegram.": "快照日期待公布。具体时间和发放详情将在官方 X 和 Telegram 公布。",
    "Do I need to connect my wallet to check the airdrop?": "查看空投需要连接钱包吗？",
    "No. This website does not ask you to connect a wallet or sign anything. Any claim details, if needed, will only be announced on our official channels.": "不需要。本网站不会要求你连接钱包或签署任何内容。如有领取详情，只会在官方渠道公布。",
    "How do I stay safe?": "如何保障安全？",
    "We will never ask for your seed phrase or private key, and we will never DM you first asking for funds. Always verify the contract address shown on this site before buying.": "我们绝不会索要你的助记词或私钥，也绝不会主动私信向你索要资金。购买前请务必核对本网站显示的合约地址。",
    "Where can I buy": "在哪里可以购买",
    "Trading is not open yet. The official contract address is shown on this site. Exchange and DEX links will be listed once trading opens.": "交易尚未开启。官方合约地址已在本网站显示。交易开启后会列出交易所和 DEX 链接。",
    "Community-led meme coin · Community airdrop for penguin NFT holders": "社区主导的 meme 币 · 面向企鹅 NFT 持有者的社区空投",
    "Risk disclaimer:": "风险提示：",
    "is a meme coin created for entertainment and community purposes. It has no intrinsic value or expectation of financial return. Crypto assets are highly volatile and you may lose everything you put in. Nothing on this site is financial, investment or legal advice. Always do your own research and verify the contract address before buying.": "是一个为娱乐和社区目的创建的 meme 币。它没有内在价值，也不代表任何财务回报预期。加密资产波动极大，你可能会损失全部投入。本网站的任何内容都不构成财务、投资或法律建议。请务必自行研究，并在购买前核实合约地址。",
    "community. All rights reserved.": "社区。保留所有权利。",
    "__title": "Pengu ($PENGU) | 社区主导的 meme 币",
    "__desc": "Pengu ($PENGU) —— 社区主导的 meme 币，面向胖企鹅、小企鹅和新企鹅持有者进行社区空投。",
    "__langLabel": "语言"
  };

  var zhTW = {
    "Token": "代幣", "Stats": "數據", "Airdrop": "空投", "Huddle": "企鵝群", "Community": "社群", "Trading": "交易",
    "Trading not open yet": "交易尚未開啟",
    "Trading is not open yet": "交易尚未開啟",
    "❄️ Community-led meme coin ·": "❄️ 社群主導的 meme 幣 ·",
    "made by the community,": "由社群打造，",
    "for the community.": "為社群而生。",
    "A cheerful, community-first meme coin with good vibes at its core — and a": "一個快樂、社群優先的 meme 幣，以好氛圍為核心，並帶來一場",
    "community-led airdrop for 胖企鹅、小企鹅 and 新企鹅 holders": "面向胖企鹅、小企鹅和新企鹅持有者的社群空投",
    "Join community": "加入社群",
    "Contract": "合約地址",
    "Copy": "複製", "Copied": "已複製", "Copied!": "已複製！",
    "Airdrop for penguin NFT holders": "面向企鵝 NFT 持有者的空投",
    "Community-led": "社群主導",
    "Community reach": "社群影響力",
    "Growing together, one meme at a time": "一起成長，從一個迷因開始",
    "X followers update automatically from the bound X account.": "X 追蹤數會從已綁定的 X 帳號自動更新。",
    "TBA": "待公布",
    "X followers": "X 追蹤數",
    "Community members": "社群成員",
    "Meme & GIF views": "迷因與動圖瀏覽量",
    "Sample data — for preview only": "範例數據，僅供預覽",
    "The": "",
    "token": "代幣",
    "Meet": "認識",
    ") is a community-led meme coin built around one idea: crypto should be fun, friendly and open to everyone. Our little mascot stands for good vibes, creativity and a community that shows up for each other.": ") 是一個社群主導的 meme 幣，圍繞一個理念打造：加密世界應該有趣、友善、向所有人開放。我們的小企鵝代表著好氛圍、創造力和一個彼此支持的社群。",
    "As a thank-you to one of the most creative communities in crypto, a portion of the supply is planned to be shared with holders of 胖企鹅、小企鹅 and 新企鹅 through a community-led airdrop.": "為了感謝加密世界裡最有創造力的社群之一，我們計劃透過社群空投，把一部分代幣分享給胖企鹅、小企鹅和新企鹅的持有者。",
    "Name": "名稱",
    "Chain": "公鏈",
    "Total supply": "總供應量",
    "Not open yet": "尚未開啟",
    "Initiated by": "發起方",
    "Airdrop for": "空投對象",
    "Holders of 胖企鹅、小企鹅 and 新企鹅": "胖企鹅、小企鹅和新企鹅的持有者",
    "DEX on Ethereum": "以太坊 DEX",
    "Coming · trading not open yet": "即將接入 · 交易尚未開啟",
    "View": "在 Uniswap 查看",
    "on Uniswap": "",
    "Trading is not open yet and there is no Uniswap pool for": "交易尚未開啟，",
    "yet. Please wait for the official announcement before trading.": "的 Uniswap 流動性池尚未建立。請等待官方公告後再進行交易。",
    "Token allocation": "代幣分配",
    "Tokenomics →": "代幣經濟 →",
    "Community airdrop": "社群空投",
    "Liquidity": "流動性",
    "Ecosystem & marketing": "生態與行銷",
    "Ecosystem & Marketing": "生態與行銷",
    "Community & Airdrop": "社群空投",
    "Team": "團隊",
    "On-chain numbers": "鏈上數據",
    "Holder, burn and supply data will be shown here after launch.": "持有者、銷毀和供應量數據將在開放後顯示在這裡。",
    "holders over time": "持有者變化趨勢",
    "Holder chart coming soon": "持有者圖表即將上線",
    "holders": "持有者",
    "burned": "已銷毀",
    "of total supply": "佔總供應量",
    "The contract address is published below. Buying will open later. Do not swap until trading is announced on our official channels.": "合約地址已在下方公布。購買將在之後開放。在官方管道宣布交易開啟之前，請勿進行兌換。",
    "Set up a wallet": "準備錢包",
    "Download a wallet that supports": "下載支援",
    "and keep your recovery phrase private. We will never ask for it.": "的錢包，並妥善保管助記詞。我們絕不會向你索取助記詞。",
    "Get": "獲取",
    "native coin": "原生代幣",
    "Buy the native coin of": "在交易所購買",
    "on an exchange and send it to your wallet. Keep a little extra for network fees.": "的原生代幣，並轉入你的錢包。請多留一點用於支付網路手續費。",
    "Wait for trading to open": "等待交易開啟",
    "Trading is not open yet. The official contract address is:": "交易尚未開啟。官方合約地址是：",
    "Tokenomics": "代幣經濟",
    "How": "",
    "is shared": "如何分配",
    "50% community airdrop, 20% liquidity, 20% ecosystem and marketing, and 10% team.": "社群空投 50%，流動性 20%，生態與行銷 20%，團隊 10%。",
    "Community-led airdrop": "社群空投",
    "for penguin NFT holders": "面向企鵝 NFT 持有者",
    "Our community is planning to airdrop": "我們的社群計劃將",
    "to holders of 胖企鹅、小企鹅 and 新企鹅 as a thank-you for the creativity and good vibes they bring to crypto. Details will be announced on our official channels.": "空投給胖企鹅、小企鹅和新企鹅的持有者，感謝他們為加密世界帶來的創造力與好氛圍。詳情將在官方管道公布。",
    "Status:": "狀態：",
    "Coming soon": "即將推出",
    "Snapshot:": "快照：",
    "To be announced": "待公布",
    "Eligibility": "參與資格",
    "Eligibility is based on a snapshot of 胖企鹅、小企鹅 and 新企鹅 holders. The snapshot date will be posted before it is taken.": "參與資格以胖企鹅、小企鹅和新企鹅持有者的快照為準。快照日期會在快照前公布。",
    "How it will work": "空投流程",
    "Follow the announcements": "關注公告",
    "Join our X and Telegram to hear when the snapshot and rules are confirmed.": "關注我們的 X 和 Telegram，了解快照和規則的確認時間。",
    "Snapshot of penguin NFT holders": "企鵝 NFT 持有者快照",
    "Holdings of 胖企鹅、小企鹅 and 新企鹅 are recorded at the announced snapshot date, which will be announced in advance.": "將在事先公布的快照日期記錄胖企鹅、小企鹅和新企鹅的持有情況。",
    "Distribution details published": "公布發放詳情",
    "How and when": "",
    "is distributed will be explained on our official channels.": "的發放方式和時間將在官方管道說明。",
    "🛡️ Stay safe:": "🛡️ 安全提示：",
    "We will never ask for your seed phrase or private key, and we will never ask you to sign a transaction to receive the airdrop. Only trust links posted on our official X and Telegram.": "我們絕不會索取你的助記詞或私鑰，也絕不會要求你簽署交易來領取空投。請只信任我們官方 X 和 Telegram 發布的連結。",
    "Community huddle": "社群企鵝群",
    "The huddle is growing": "企鵝群正在壯大",
    "Chubby penguins in every hat, hoodie and hairdo — the community behind": "戴著各種帽子、帽T和髮型的胖企鵝，組成了",
    "Community & ecosystem": "社群與生態",
    "Built by the community": "由社群共建",
    "Memes, art and events made by holders — share yours with us.": "由持有者創作的迷因、藝術作品和活動——歡迎與我們分享你的作品。",
    "Meme contest": "迷因大賽",
    "Community meme challenges with shout-outs for the best entries.": "社群迷因挑戰，優秀作品將獲得公開推薦。",
    "Fan art": "粉絲創作",
    "Draw our mascot your way and get featured on our channels.": "用你的方式畫出我們的吉祥物，作品有機會在我們的管道展示。",
    "Community events": "社群活動",
    "AMAs, giveaways and holder events hosted by the community.": "由社群舉辦的 AMA、抽獎和持有者活動。",
    "Merch & collectibles": "周邊與收藏品",
    "Ideas for mascot merch and collectibles, shaped by holder votes.": "吉祥物周邊與收藏品的創意，由持有者投票決定。",
    "Planned": "計劃中",
    "Join the community": "加入社群",
    "About the community": "關於社群",
    "Penguins stick together": "企鵝團結在一起",
    "In the cold, penguins survive by huddling close.": "在寒冷中，企鵝靠緊緊依偎在一起生存。",
    "is built on the same idea: a community-initiated project started by people who love chubby penguins and want to bring more of them together.": "背後也是同樣的理念：這是一個由喜愛胖企鵝的人們發起的社群項目，希望讓更多胖企鵝聚在一起。",
    "Community-initiated": "社群發起",
    "Started by the community, shaped by the community.": "由社群發起，由社群塑造。",
    "A community thank-you shared with holders of 胖企鹅、小企鹅 and 新企鹅.": "一份分享給胖企鹅、小企鹅和新企鹅持有者的社群謝禮。",
    "Good vibes first": "好氛圍優先",
    "Memes, art and events made by holders, for holders.": "由持有者為持有者創作的迷因、藝術作品和活動。",
    "Roadmap": "路線圖",
    "Milestones": "里程碑",
    "Dates that are not confirmed yet will be announced on our official channels.": "尚未確定的日期將在官方管道公布。",
    "✓ Live": "✓ 已上線",
    "Community website": "社群官網",
    "The community website is live, with the official contract address published.": "社群官網已上線，並公布了官方合約地址。",
    "✓ Deployed": "✓ 已部署",
    "Token deployed on": "代幣已部署在",
    "is deployed with a fixed total supply of 1,000,000,000.": "已部署，固定總供應量為 1,000,000,000 枚。",
    "⏳ Not open yet": "⏳ 尚未開啟",
    "Trading opens": "交易開啟",
    "Trading is not open yet. It will be announced on our official channels.": "交易尚未開啟，開啟時間將在官方管道公布。",
    "📅 To be announced": "📅 待公布",
    "Airdrop snapshot for penguin NFT holders": "企鵝 NFT 持有者空投快照",
    "The snapshot date for holders of 胖企鹅、小企鹅 and 新企鹅 will be announced.": "胖企鹅、小企鹅和新企鹅持有者的快照日期將另行公布。",
    "🎁 Coming soon": "🎁 即將推出",
    "50% of the supply is allocated to the community airdrop. Distribution details will be published on our official channels.": "總供應量的 50% 分配給社群空投。發放詳情將在官方管道公布。",
    "Pengu at a glance": "Pengu 一覽",
    "Everything in one huddle": "關鍵資訊一目了然",
    "The key facts about": "關於",
    ", all in one place.": "的關鍵資訊，都在這裡。",
    "Airdrop for holders of": "空投對象（持有者）",
    "Follow on X": "在 X 上追蹤",
    "Questions from the huddle": "社群常見問題",
    "Can’t find your answer? Ask us on X or Telegram.": "沒找到答案？歡迎在 X 或 Telegram 上詢問我們。",
    "What is": "什麼是",
    ") is a community-led meme coin on": ") 是一個部署在",
    ", made by the community for the community.": "上的社群主導 meme 幣，由社群打造，為社群而生。",
    "Who is behind it?": "項目由誰發起？",
    "It is a community-initiated project:": "這是一個社群發起的項目：",
    "Who can receive the airdrop?": "誰可以獲得空投？",
    "The community-led airdrop is planned for holders of 胖企鹅、小企鹅 and 新企鹅.": "社群空投計劃面向胖企鹅、小企鹅和新企鹅的持有者。",
    "When is the airdrop?": "空投什麼時候進行？",
    "The snapshot date will be announced. Timing and distribution details will be announced on our official X and Telegram.": "快照日期待公布。具體時間和發放詳情將在官方 X 和 Telegram 公布。",
    "Do I need to connect my wallet to check the airdrop?": "查看空投需要連接錢包嗎？",
    "No. This website does not ask you to connect a wallet or sign anything. Any claim details, if needed, will only be announced on our official channels.": "不需要。本網站不會要求你連接錢包或簽署任何內容。如有領取詳情，只會在官方管道公布。",
    "How do I stay safe?": "如何保障安全？",
    "We will never ask for your seed phrase or private key, and we will never DM you first asking for funds. Always verify the contract address shown on this site before buying.": "我們絕不會索取你的助記詞或私鑰，也絕不會主動私訊向你索取資金。購買前請務必核對本網站顯示的合約地址。",
    "Where can I buy": "在哪裡可以購買",
    "Trading is not open yet. The official contract address is shown on this site. Exchange and DEX links will be listed once trading opens.": "交易尚未開啟。官方合約地址已在本網站顯示。交易開啟後會列出交易所和 DEX 連結。",
    "Community-led meme coin · Community airdrop for penguin NFT holders": "社群主導的 meme 幣 · 面向企鵝 NFT 持有者的社群空投",
    "Risk disclaimer:": "風險提示：",
    "is a meme coin created for entertainment and community purposes. It has no intrinsic value or expectation of financial return. Crypto assets are highly volatile and you may lose everything you put in. Nothing on this site is financial, investment or legal advice. Always do your own research and verify the contract address before buying.": "是一個為娛樂和社群目的創建的 meme 幣。它沒有內在價值，也不代表任何財務回報預期。加密資產波動極大，你可能會損失全部投入。本網站的任何內容都不構成財務、投資或法律建議。請務必自行研究，並在購買前核實合約地址。",
    "community. All rights reserved.": "社群。保留所有權利。",
    "__title": "Pengu ($PENGU) | 社群主導的 meme 幣",
    "__desc": "Pengu ($PENGU) —— 社群主導的 meme 幣，面向胖企鹅、小企鹅和新企鹅持有者進行社群空投。",
    "__langLabel": "語言"
  };

  var DICT = { "zh-CN": zhCN, "zh-TW": zhTW };
  var current = "en";
  var nodes = [];

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === "SCRIPT" || p === "STYLE" || p === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        if (n.parentNode && n.parentNode.closest && n.parentNode.closest("#langSwitch")) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while ((n = walker.nextNode())) nodes.push({ node: n, en: n.nodeValue });
  }

  function translateValue(en, dict, node) {
    var key = en.trim();
    if (key === "." && node && node.previousSibling) {
      var prev = node.previousSibling;
      var pt = prev.nodeType === 3 ? prev.nodeValue : (prev.textContent || "");
      if (/[\u4e00-\u9fff]\s*$/.test(pt)) return en.replace(".", "。");
    }
    var key = en.trim();
    if (!Object.prototype.hasOwnProperty.call(dict, key)) return en;
    var lead = en.match(/^\s*/)[0], tail = en.match(/\s*$/)[0];
    var t = dict[key];
    return t === "" ? "" : lead + t + tail;
  }

  function apply(lang) {
    current = LANGS[lang] ? lang : "en";
    var dict = DICT[current];
    nodes.forEach(function (item) {
      var cur = item.node.nodeValue;
      // Live values written by main.js (X follower count etc.) must survive language switches.
      if (/\d/.test(cur) && cur.trim() !== item.en.trim() && (!dict || cur !== translateValue(item.en, dict, item.node)) && !(item.last !== undefined && cur === item.last)) return;
      var v = dict ? translateValue(item.en, dict, item.node) : item.en;
      if (cur !== v) item.node.nodeValue = v;
      item.last = v;
    });
    document.documentElement.lang = current === "en" ? "en" : current;
    var C = window.SITE_CONFIG || {};
    var name = C.coinName || "Pengu", tick = C.ticker || "$PENGU";
    document.title = dict ? dict.__title : name + " (" + tick + ") | Community-led meme coin";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", dict ? dict.__desc : name + " (" + tick + ") — a community-led meme coin with a community airdrop for 胖企鹅、小企鹅 and 新企鹅 holders.");
    var cur = document.getElementById("langCur");
    if (cur) cur.textContent = LANGS[current];
    var btn = document.getElementById("langBtn");
    if (btn) btn.setAttribute("aria-label", dict ? dict.__langLabel : "Language");
    document.querySelectorAll("#langMenu [data-lang]").forEach(function (li) {
      var on = li.getAttribute("data-lang") === current;
      li.setAttribute("aria-selected", on ? "true" : "false");
      li.classList.toggle("active", on);
    });
    document.documentElement.setAttribute("data-lang", current);
  }

  function detect() {
    try { var s = localStorage.getItem(KEY); if (s && LANGS[s]) return s; } catch (e) {}
    var l = String(navigator.language || (navigator.languages && navigator.languages[0]) || "en").toLowerCase();
    if (l.indexOf("zh") === 0) return /tw|hk|mo|hant/.test(l) ? "zh-TW" : "zh-CN";
    return "en";
  }

  function setLang(lang, remember) {
    apply(lang);
    if (remember) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  }

  window.PENGU_I18N = {
    t: function (en) { var d = DICT[current]; return d && Object.prototype.hasOwnProperty.call(d, en) ? d[en] : en; },
    lang: function () { return current; },
    set: function (l) { setLang(l, true); }
  };

  // Runs after config.js and main.js have filled in values (scripts are at end of body, in order).
  collect();
  apply(detect());

  var sw = document.getElementById("langSwitch"), btn = document.getElementById("langBtn"), menu = document.getElementById("langMenu");
  if (sw && btn && menu) {
    function open(o) { menu.hidden = !o; btn.setAttribute("aria-expanded", o ? "true" : "false"); sw.classList.toggle("open", o); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); open(menu.hidden); });
    menu.querySelectorAll("[data-lang]").forEach(function (li) {
      function pick() { setLang(li.getAttribute("data-lang"), true); open(false); btn.focus(); }
      li.addEventListener("click", pick);
      li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
    document.addEventListener("click", function (e) { if (!sw.contains(e.target)) open(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
  }
})();
