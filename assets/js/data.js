/* =====================================================================
   DỮ LIỆU MẪU – tiếng Trung phồn thể (zh-tw)
   ---------------------------------------------------------------------
   Mỗi ngôn ngữ là một file và đăng ký vào window.MOCK_DATA theo mã ngôn ngữ:
     data.js      -> MOCK_DATA['zh-tw']      (file này)
     data.vi.js   -> MOCK_DATA['vi']         (bản dịch tiếng Việt)

   Cấu trúc giữ nguyên tên khóa như API gốc, chỉ lược bỏ các trường không dùng:
     init      -> phản hồi của POST /home/init        (cấu hình toàn site)
     news      -> dữ liệu tin tức. Nhập tin MỘT LẦN ở news.items là đủ cho
                  trang chủ, danh sách tin và chi tiết tin (xem chú thích bên dưới)
     messages  -> các câu thông báo

   Màu        : chuỗi "r,g,b,a"  -> CSS sẽ đổi thành rgba(r,g,b,a)
   Vị trí     : đơn vị rem (1rem = 1% chiều rộng thiết kế)
   Ảnh        : đang trỏ tới thư mục assets/img (bản tải cục bộ)
   Khi có API thật, xem assets/js/api.js.
   ===================================================================== */
window.MOCK_DATA = window.MOCK_DATA || {};
window.MOCK_DATA['zh-tw'] = {
  init: {
    status: 1,
    data: {
      // Thông tin game
      game: {
        // Mã game – là tham số `game` gửi lên API
        sign: "wjcsasia",
        // Tên game
        name: "問劍長生-亞洲服",
        // Logo ở góc trái thanh điều hướng
        icon: "assets/img/apiupload/20250911/989468c27acb3b772.png",
        // Danh sách ngôn ngữ của dropdown. `code` là giá trị của ?lang= trên URL
        langList: [
          {
            code: "zh-tw",
            name_cn: "繁中",
            name: "繁體中文",
            marks: ["zh-tw"],
            isoArea: ["tw"],
          },
          {
            code: "ko",
            name_cn: "韩语",
            name: "한국어",
            marks: ["ko-kr"],
            isoArea: ["kr"],
          },
          {
            code: "en",
            name_cn: "英语",
            name: "English",
            marks: ["en-us", "en-gb", "en-ca"],
            isoArea: ["us", "gb", "ca"],
          },
          {
            code: "vi",
            name_cn: "越南语",
            name: "Tiếng Việt",
            marks: ["vi-vn"],
            isoArea: ["vn"],
          },
        ],
        // Tên ngôn ngữ hiện tại
        curLang: "繁體中文",
        // Biến thể giao diện (xem giải thích từng khóa bên dưới)
        style_conf: {
          // Kiểu khối tin tức: 1 = thẻ tin; 2 = banner xoay + tab danh mục. Bản clone làm kiểu 2
          news: 2,
          // Kiểu slider tính năng: 1 = ảnh dọc, 3 cột (coverflow dọc)
          feature: 1,
          // Kiểu thanh nổi bên phải: 1 = chỉ icon; 2 = mã QR + danh sách liên kết
          sidebar: 2,
          // Xếp loại nút tải trên mobile: 1 = xếp dọc; 2 = 3 nút một hàng; 3 = 2 nút một hàng
          home_btn_m: 2,
          // 2 = bật hiệu ứng xuất hiện khi cuộn (bản clone không làm phần này)
          float: 1,
          // Vị trí nhân vật: "1" = bên trái; 2 = đảo sang bên phải
          role_layout: "1",
          // Như trên nhưng cho khối nhân vật thứ 2 (không dùng)
          role_layout2: "1",
        },
        // Các khối hiển thị ở trang chủ. Bản clone dùng: home_kv, home_download, home_sidebar, home_news, home_roles, home_feature, home_nav, home_privacy
        home_module: [
          "main",
          "home_kv",
          "home_download",
          "home_sidebar",
          "home_news",
          "home_roles",
          "home_feature",
          "home_nav",
          "home_privacy",
        ],
      },
      config: {
        // Thẻ <title>, meta description và keywords
        seo: {
          title: "《問劍長生-亞洲服》官方網站 | 3D御劍空戰MMO・爽到飛天",
          kwd: "問劍長生,官方,官網,亞洲服,御劍,3D,飛行,下載,評價,空戰,掛機,放置,一念逍遙,雷霆,仙俠,修仙,手遊,RPG,MMO,攻略,福利,邪修,仙劍,仙界,渡劫,儲值,週年,資訊,PC,優惠,回饋,私服,交易 问剑长生,官方,官网,亚洲服,御剑,3d,飞行,下载,评价,空战,挂机,放置,一念逍遥,雷霆,仙侠,修仙,手游,RPG,MMO,攻略,福利,邪修,仙剑,仙界,渡劫,充值,周年,资讯,PC,优惠,返利,私服,交易",
          desc: "放手去御劍，空戰爽上天！次世代3D御劍空戰MMO《問劍長生-亞洲服》好評公測中。3D動畫還原小說級空戰場面，特色三系職業隨心修煉，跨區域對戰組隊刷金，掛機就可以戰鬥升級！一起來體驗御劍天驕的修仙人生！",
        },
        // Menu trên cùng. `id` = "home" để đánh dấu mục đang active. Nếu có `subList` thì thành menu xổ xuống
        headerNavList: [
          {
            id: "home",
            titleCn: "首页",
            title: "首頁",
            href: "/wjcsasia/?lang=zh-tw",
          },
          {
            id: "news",
            titleCn: "新闻",
            title: "新聞",
            href: "/wjcsasia/news?lang=zh-tw",
          },
          {
            id: "topup",
            titleCn: "官网儲值",
            title: "官方儲值",
            href: "https://gamepay.ltgamesglobal.com/addCredit?cur_game=99&media=W990001&lang=zh",
          },
        ],
        // Màu và ảnh của thanh điều hướng + thanh nổi bên phải. Màu có dạng "r,g,b,a"
        headerNavStyle: {
          // Màu nền thanh điều hướng
          colorBg: "35,41,43,1",
          // Màu viền dưới thanh điều hướng
          colorBorder: "35,41,43,1",
          // Màu chữ menu
          colorTxtDefault: "255,255,255,1",
          // Màu nền mục con khi hover
          colorHoverBg: "255,255,255,1",
          // Màu chữ menu khi hover / active
          colorHoverTxt: "56,122,126,1",
          colorFLoatBorder1920: "0,1,1,0",
          // Viền nút mạng xã hội trong menu mobile
          colorFLoatBorder768: "255,255,255,1",
          colorFLoatBg1920: "1,1,1,0",
          // Màu nền nút mạng xã hội trong menu mobile
          colorFLoatBg768: "255,255,255,1",
          // Màu chữ tiêu đề mạng xã hội trong menu mobile
          colorFLoatTxt: "255,255,255,1",
          // Màu dấu X, mũi tên xổ xuống
          colorIcon: "185,138,82,1",
          // Màu chữ tiêu đề trên mã QR
          colorQrTitle: "1,1,1,1",
          // Màu chữ liên kết trong thanh nổi
          colorSideNavDefault: "34,129,124,1",
          // Màu chữ liên kết khi hover
          colorSideNavHover: "164,115,29,1",
          // Tiêu đề trên mã QR
          qrName: "掃碼下載",
          // Nội dung mã QR (link trang tải)
          qrHref: "https://game.ltgamesglobal.com/wjcsasia/download?lang=zh-tw",
          // Ảnh nhỏ ở giữa mã QR
          qrIcon: "assets/img/apiupload/20251014/692368edc57c6224a.jpg",
          // Tiêu đề phía trên các nút mạng xã hội trong menu mobile
          followUsText: "關注社媒",
          // Ảnh nền của thanh nổi bên phải
          imgNavBg: "assets/img/apiupload/20250911/901368c27e8f3b438.png",
          // Icon nút menu (hamburger) trên tablet / mobile
          imgNavM: "assets/img/apiupload/20250911/790468c27e9915dd2.png",
          // Icon của dropdown ngôn ngữ
          imgBtnSwitch: "assets/img/apiupload/20250911/142668c27e9d6ca97.png",
        },
        // Banner đầu trang
        homeKv: {
          // Ảnh banner cho màn hình ≥ 769px
          img1920: "assets/img/apiupload/20260529/22776a193b6126308.jpg",
          // Ảnh banner cho mobile (≤ 768px)
          img768: "assets/img/apiupload/20260529/59146a193b662e3cc.jpg",
          // Link video nền (để rỗng nếu không dùng)
          video: "",
          // Vị trí (rem) của cụm nút tải – mobile
          btnBoxPositionY768: "8",
          // Vị trí (rem) của cụm nút tải – tablet
          btnBoxPositionY1179: "7",
          // Vị trí (rem) của cụm nút tải – desktop
          btnBoxPositionY1920: "6.9",
          // Vị trí (rem) của cụm nút tải – màn ≥ 1921px
          btnBoxPositionY4k: "9.5",
        },
        // Các nút tải dưới banner. `name` đồng thời là class CSS của nút
        homeDownload: [
          {
            name: "applestore",
            imgBtn: "assets/img/apiupload/20251127/939769279f13974c1.png",
            href: "https://apps.apple.com/tw/app/%E5%95%8F%E5%8A%8D%E9%95%B7%E7%94%9F/id6744726523",
          },
          {
            name: "googleplay",
            imgBtn: "assets/img/apiupload/20251127/445069279f093c8db.png",
            href: "https://play.google.com/store/apps/details?id=com.wjcsasia.android",
          },
          {
            name: "topup",
            imgBtn: "assets/img/apiupload/20250915/755868c787ec35088.png",
            href: "https://gamepay.ltgamesglobal.com/addCredit?cur_game=99&media=W990001&lang=zh",
          },
        ],
        // Danh sách liên kết mạng xã hội (thanh nổi bên phải + menu mobile)
        sideNavList: [
          {
            name: "Facebook",
            href: "https://www.facebook.com/SwordImmortal.TW/",
            imgBtn: "assets/img/apiupload/20250911/794468c280bba329b.png",
          },
          {
            name: "Line",
            href: "https://line.me/ti/g2/yl88Kjew2PMGlBouKAw-nJ1dEG2NI7Ife1881A?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
            imgBtn: "assets/img/apiupload/20250911/818768c280ccdd5f5.png",
          },
          {
            name: "Discord",
            href: "https://discord.gg/sWUEGpb6E4",
            imgBtn: "assets/img/apiupload/20250911/181168c2810af3da8.png",
          },
          {
            name: "YouTube",
            href: "https://www.youtube.com/@%E5%95%8F%E5%8A%8D%E9%95%B7%E7%94%9Fofficial",
            imgBtn: "assets/img/apiupload/20250911/365868c281145def5.png",
          },
          {
            name: "哈啦板",
            href: "https://forum.gamer.com.tw/B.php?bsn=83086",
            imgBtn: "assets/img/apiupload/20251202/2713692e949f38a26.png",
          },
          {
            name: "官網儲值",
            href: "https://wjcsasia.onelink.me/IS9S/cw3izvyk",
            imgBtn: "assets/img/apiupload/20250911/329768c2813321961.png",
          },
        ],
        // Banner xoay phía trên khối tin tức
        homeNewsSlides: [
          {
            name: "1",
            href: "/wjcsasia/news/206?lang=zh-tw",
            img: "assets/img/apiupload/20260618/79446a3353fd1a202.png",
          },
          {
            name: "2",
            href: "/wjcsasia/news/206?lang=zh-tw",
            img: "assets/img/apiupload/20260618/51686a33540caf147.png",
          },
          {
            name: "3",
            href: "/wjcsasia/news/206?lang=zh-tw",
            img: "assets/img/apiupload/20251128/933869297aefe1d9d.png",
          },
          {
            name: "4",
            href: "/wjcsasia/news/206?lang=zh-tw",
            img: "assets/img/apiupload/20260618/58816a335428b0ecf.png",
          },
        ],
        // Màu, ảnh nền và các ảnh nhỏ của khối tin tức
        homeNewsStyle: {
          // Ảnh nền khối tin tức – desktop
          imgBg1920: "assets/img/apiupload/20250929/425468da1e0a989f2.jpg",
          // Ảnh nền khối tin tức – mobile / tablet
          imgBg768: "assets/img/apiupload/20250929/451968da1e0f552e9.jpg",
          // Khung chứa banner + danh sách tin – desktop
          imgBgMain1920: "assets/img/apiupload/20250922/563568d0fdbe8110d.png",
          // Khung chứa tab + danh sách tin – mobile / tablet
          imgBgMain768: "assets/img/apiupload/20250911/397868c282fe267c4.png",
          // Chữ của nút "xem thêm"
          moreText: "更多",
          // Màu tiêu đề tin
          colorTitle: "140,152,148,1",
          // Chữ tab danh mục
          colorCategoryDefault: "136,147,150,1",
          // Chữ tab danh mục đang chọn
          colorCategoryChecked: "43,125,128,1",
          // Gạch chân tab đang chọn
          colorCategoryUnderline: "43,125,128,1",
          // Viền dưới hàng tab
          colorLine: "203,206,201,1",
          // Viền đứt giữa các dòng tin
          colorLineContent: "225,230,224,1",
          // Màu dấu "+" của nút xem thêm
          colorMoreIcon: "255,255,255,1",
          // Màu nền ô "+" của nút xem thêm
          colorMoreIconBg: "43,117,139,1",
          // Ảnh nền của nút "xem thêm" – mobile / tablet
          imgMore: "assets/img/apiupload/20250915/320368c7872220f2c.png",
          // Màu ngày đăng
          colorDate: "166,169,164,1",
          // Màu chấm điều hướng của banner
          colorDot: "251,246,145,1",
        },
        // Danh sách nhân vật / lớp nhân vật
        homeRoleList: [
          {
            name: "雷修",
            desc: "<p style=\"margin-left:88px\"><img alt=\"\" src=\"assets/img/apiupload/20250918/704068cbc66e1c22b.png\" style=\"height:55px; width:173px\" /></p>\r\n<div style=\"margin-left:96.5px; text-align:justify; color:#50716F;\">\r\n派系特點：機率增傷、爆發<br />\r\n推薦流派：五雷、神霄<br />\r\n太虛流派傳《太虛玄霄籙》修上界五雷仙法與道玄真人補全的神霄雷法</div>\r\n",
            descMobile: "<p style=\"text-align:right\"><span style=\"line-height:0\"><img alt=\"\" src=\"assets/img/apiupload/20250918/704068cbc66e1c22b.png\" style=\"height:38px; width:120px\" /> \r\n<div style=\"margin-left:45px; text-align: justify; color:#50716F; padding: 5px; box-sizing: border-box;\">\r\n派系特點：機率增傷、爆發<br />\r\n推薦流派：五雷、神霄<br />\r\n太虛流派傳《太虛玄霄籙》修上界五雷仙法與道玄真人補全的神霄雷法</div>",
            imgName: "assets/img/apiupload/20250912/603568c3cfb0bc58d.png",
            imgNameMobile: "assets/img/apiupload/20250912/413668c3cfb58cc32.png",
            imgSmall: "assets/img/apiupload/20250911/891968c281ad8fa3f.png",
            imgBig1920: "assets/img/apiupload/20250918/621668cbcb658c679.png",
            imgBig768: "assets/img/apiupload/20250918/655768cbcc2de4ea3.png",
          },
          {
            name: "火修",
            desc: "<p style=\"margin-left:88px\"><img alt=\"\" src=\"assets/img/apiupload/20250918/467868cbc6789015f.png\" style=\"height:55px; width:173px\" /></p>\r\n<div style=\"margin-left:96.5px; text-align:justify; color:#50716F;\">\r\n派系特點：群傷、灼燒<br />\r\n推薦流派：離火、天爐<br />\r\n焚陽為道院三大根本派系之一，傳《南明焚陽經》修上界天爐真紅與雲房真人自創的離火之法。 ",
            descMobile: "<p style=\"text-align:right\"><span style=\"line-height:0\"><img alt=\"\" src=\"assets/img/apiupload/20250918/467868cbc6789015f.png\" style=\"height:38px; width:120px\" /> </span></p>\r\n<div style=\"margin-left:45px; text-align: justify; color:#50716F; padding: 5px; box-sizing: border-box;\">\r\n派系特點：群傷、灼燒<br />\r\n推薦流派：離火、天爐<br />\r\n焚陽為道院三大根本派系之一，傳《南明焚陽經》修上界天爐真紅與雲房真人自創的離火之法。 ",
            imgName: "assets/img/apiupload/20250912/301768c3f068d5296.png",
            imgNameMobile: "assets/img/apiupload/20250912/603568c3f06c4ab59.png",
            imgSmall: "assets/img/apiupload/20250912/271768c3f0732e948.png",
            imgBig1920: "assets/img/apiupload/20250918/902268cbcb22917b5.png",
            imgBig768: "assets/img/apiupload/20250918/284168cbcc35c5bb9.png",
          },
          {
            name: "剑修",
            desc: "<p style=\"margin-left:88px\"><img alt=\"\" src=\"assets/img/apiupload/20250918/971068cbc681adec0.png\" style=\"height:55px; width:173px\" /></p>\r\n<div style=\"margin-left:96.5px; text-align:justify; color:#50716F;\">\r\n派系特徵：單體、破盾、斬殺<br />\r\n推薦流派：重光、伏龍<br />\r\n作為擅長用劍的流派，真武作為道院三大根本派系之一，傳《真武兩儀訣》修上界重光劍與純陽真人自創的伏龍劍法",
            descMobile: "<p style=\"text-align:right\"><span style=\"line-height:0\"><img alt=\"\" src=\"assets/img/apiupload/20250918/971068cbc681adec0.png\" style=\"height:38px; width:120px\" /> </span></p>\r\n<div style=\"margin-left:45px; text-align: justify; color:#50716F; padding: 5px; box-sizing: border-box;\">\r\n派系特徵：單體、破盾、斬殺<br />\r\n推薦流派：重光、伏龍<br />\r\n作為擅長用劍的流派，真武作為道院三大根本派系之一，傳《真武兩儀訣》修上界重光劍與純陽真人自創的伏龍劍法",
            imgName: "assets/img/apiupload/20250912/822368c3f1063e52b.png",
            imgNameMobile: "assets/img/apiupload/20250912/568368c3f10a06440.png",
            imgSmall: "assets/img/apiupload/20250912/613068c3f10f8e035.png",
            imgBig1920: "assets/img/apiupload/20250918/517768cbcb2c863b0.png",
            imgBig768: "assets/img/apiupload/20250918/219068cbcc3e5940b.png",
          },
        ],
        // Nền, khung thumbnail và 2 nút mũi tên của khối nhân vật
        homeRoleStyle: {
          // Ảnh nền khối nhân vật – desktop
          imgBg1920: "assets/img/apiupload/20250929/668268da1e4c81be3.jpg",
          // Ảnh nền khối nhân vật – mobile / tablet
          imgBg768: "assets/img/apiupload/20250929/661668da1e5126bba.jpg",
          // Khung nền của thumbnail đang chọn
          imgRoleBg: "assets/img/apiupload/20250911/936468c28256c8fdd.png",
          // Nút mũi tên trái
          imgBtnLeft: "assets/img/apiupload/20250912/524268c37feff0ba1.png",
          // Nút mũi tên phải
          imgBtnRight: "assets/img/apiupload/20250912/397068c37ff63147d.png",
        },
        // Các ảnh của slider tính năng
        homeFeatureList: [
          {
            img: "assets/img/apiupload/20251014/572868ee08ad2e2f1.jpg",
          },
          {
            img: "assets/img/apiupload/20251014/634868ee08b38bdc5.jpg",
          },
          {
            img: "assets/img/apiupload/20251014/600068ee08b9898b3.jpg",
          },
          {
            img: "assets/img/apiupload/20251014/676368ee08c201ba3.jpg",
          },
          {
            img: "assets/img/apiupload/20251014/835468ee08cac0e4a.jpg",
          },
          {
            img: "assets/img/apiupload/20251014/684468ee08d17ed4e.jpg",
          },
        ],
        // Nền, nút mũi tên và 2 ảnh chấm của slider tính năng
        homeFeatureStyle: {
          // Ảnh nền khối tính năng – desktop
          imgBg1920: "assets/img/apiupload/20250929/775468da1e6ad9887.jpg",
          // Ảnh nền khối tính năng – mobile / tablet
          imgBg768: "assets/img/apiupload/20250929/907368da1e6f5fa1e.jpg",
          // Nút mũi tên trái
          imgBtnLeft: "assets/img/apiupload/20250912/828068c3800c3f268.png",
          // Nút mũi tên phải
          imgBtnRight: "assets/img/apiupload/20250912/864568c380116424f.png",
          // Ảnh chấm đang chọn
          imgChecked: "assets/img/apiupload/20250912/181068c3808913ca1.png",
          // Ảnh chấm thường
          imgDefault: "assets/img/apiupload/20250912/904868c3808e31c09.png",
        },
        // Footer và banner cookie
        homeFooter: {
          // Màu nền footer
          colorBg: "38,33,33,1",
          // Màu chữ footer
          colorTxt: "244,244,244,1",
          // Nội dung footer (HTML)
          copyright: "<div class=\"footer-box\">\r\n                <div class=\"icon-logo\">\r\n                    <a href=\"javascript:;\">\r\n                        <img src=\"assets/img/common/images/sprite-common.png\" alt=\"\">\r\n                    </a>\r\n                </div>\r\n                <div class=\"footer-txt\">\r\n                    <p>Copyright©2025 LTGAMES GLOBAL. 保留一切權利。<br>\r\n*本遊戲涉及暴力（可愛人物打鬥）、虛擬結婚，依遊戲軟體分級管理辦法分類爲輔導十二歲級。<br>\r\n*本遊戲為免費使用，遊戲内另提供購買虛擬遊戲幣、物品等付費服務。<br>\r\n*請注意使用時間，避免沉迷於遊戲。<br>\r\n                </div>\r\n            </div>",
          // Nội dung banner cookie (HTML)
          cookie: "您好！歡迎來到我們的網站。如果您選擇繼續瀏覽，即表示您同意我們的 Cookie 使用規範。如需瞭解更多資訊，請參閱我們的 <a href=\"https://game.ltgamesglobal.com/privacy?lang=zh-hk\"  target=\"_blank\">隱私權政策</a>。",
          // Màu link trong banner cookie
          cookieLinkColor: "1,1,1,1",
          // Màu nền banner cookie
          colorCookieBg: "255,255,255,1",
          // Màu chữ banner cookie
          colorCookieTxt: "1,0,0,1",
          // Màu nút đồng ý
          colorCookieBtn: "255,165,87,1",
          // Chữ nút đồng ý
          CookieBtnYes: "同意",
          // Chữ nút từ chối
          CookieBtnNo: "拒絕",
          statistics: "",
          gta: "",
        },
        // Màu nền, chữ và đường kẻ của các trang con (danh sách tin, chi tiết tin)
        innerStyle: {
          imgIco: "assets/img/apiupload/20260612/66696a2bdcb756a5e.png",
          // Màu chữ tiêu đề và nội dung bài viết
          colorTxt: "75,109,110,1",
          // Màu nền vùng nội dung, dạng "r,g,b,a"
          colorBg: "216,247,246,1",
          // Màu đường kẻ ngang (dưới tab, giữa các tin, dưới tiêu đề bài)
          colorLine: "33,142,150,1",
        },
        // Màu và ảnh tiêu đề của trang danh sách tin
        newsStyle: {
          allText: "All",
          // Ảnh tiêu đề phía trên danh sách tin
          imgBg: "assets/img/apiupload/20250912/876568c3c317ef87d.png",
          // Chữ tab và gạch chân tab đang chọn
          colorTypeChecked: "56,122,126,1",
          // Chữ tab danh mục
          colorTypeDefault: "35,41,43,1",
          // Màu tiêu đề tin trong danh sách
          colorTitle: "35,41,43,1",
          // Màu phần tóm tắt trong danh sách
          colorContent: "35,41,43,1",
        },
      },
    },
  },
  news: {
    // Banner xoay ở khối tin tức của trang chủ. `href` rỗng → không nhảy
    newsBanner: [
      {
        name: "1",
        href: "/wjcsasia/news/206?lang=zh-tw",
        img: "assets/img/apiupload/20260618/79446a3353fd1a202.png",
      },
      {
        name: "2",
        href: "/wjcsasia/news/206?lang=zh-tw",
        img: "assets/img/apiupload/20260618/51686a33540caf147.png",
      },
      {
        name: "3",
        href: "/wjcsasia/news/206?lang=zh-tw",
        img: "assets/img/apiupload/20251128/933869297aefe1d9d.png",
      },
      {
        name: "4",
        href: "/wjcsasia/news/206?lang=zh-tw",
        img: "assets/img/apiupload/20260618/58816a335428b0ecf.png",
      },
    ],
    // Danh mục tin. `id` = 0 là "Tất cả"; id là số hay chuỗi đều được
    category: [
      {
        id: 0,
        name: "All",
      },
      {
        id: "12",
        name: "新聞",
      },
      {
        id: "11",
        name: "公告",
      },
    ],
    // Toàn bộ tin của site. Nhập tin ở đây một lần là đủ: trang chủ, danh sách tin và chi tiết tin đều lấy từ đây.
    // Trang chủ: mỗi danh mục 4 tin mới nhất. Danh sách: 10 tin mỗi trang.
    items: [
      {
        id: "217",
        category: "11",
        imageUrl: "assets/img/apiupload/20261008/81156ac73391a7261.png",
        title: "【公測服】聊天訊息刪除功能調整說明 ",
        resume: "【公測服】聊天訊息刪除功能調整說明 ",
        publishTime: "2026-10-08",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">仙長好！&nbsp;</span></span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">為優化位面性能，保證【公測服】各仙長的遊戲體驗，我們計劃在2026年11月8日更新後定期對角色傳音聊天記錄（含文字、圖片與表情）做清除處理，請您在此前及時截圖保存需留存的傳音聊天記錄內容，具體清除規則如下：&nbsp;</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">1.系統將在您登入時檢查，若您帳號內的傳音聊天記錄距上次清理已超過30天，或從未清理過，則執行一次清理。&nbsp;</span></span></span><br />\r\n<span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">2.截至清理執行時，已超過90天的遊戲內傳音聊天記錄內容將被清除，清除後無法恢復。&nbsp;</span></span></span><br />\r\n<span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">3.需向您說明，消息滿90天後不會立即清除，需等到您登入且滿足上述觸發條件時才清除，實際清除時間可能晚於傳音聊天消息發出或接收滿90天。&nbsp;</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">如有疑問，可隨時聯繫【客服】。</span></span></span></p>\r\n",
      },
      {
        id: "212",
        category: "11",
        imageUrl: "assets/img/apiupload/20260825/80696a8d3cdaafb2c.png",
        title: "角色隱藏功能調整說明",
        resume: "角色隱藏功能調整說明",
        publishTime: "2026-08-25",
        link: "",
        content: "<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">為最佳化位面效能，確保【公測服】各位仙長的遊戲體驗，我們預計於 8 月 26 日位面維修時，針對部分角色隱藏功能進行調整，具體規則如下：</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;1. 原角色 60 天未登入後進入隱藏列表，調整為角色超過 14 天未登入後進入隱藏列表；</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;2. 帳號長時間未登入（60 天以上），且帳號沒有任何儲值紀錄、帳號下所有角色境界皆低於返虛前期時，角色將暫時隱藏，不會顯示於伺服器列表；</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;若仙長不希望帳號下的角色進入隱藏列表或被隱藏，可在觸發條件前登入一次角色，即可避免角色進入隱藏列表或被隱藏的情況！如有角色被隱藏而未顯示的相關問題，可隨時聯繫【客服】諮詢及回饋處理。</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;望與仙長同登大道，共赴長生！</span></span></span></p>\r\n",
      },
      {
        id: "206",
        category: "12",
        imageUrl: "assets/img/apiupload/20261123/73006b03d5bb72053.jpg",
        title: "《問劍長生》半週年升級「亞洲服」，狂撒福利21天，15地混戰開啟",
        resume: "3D御劍修仙MMO手遊《問劍長生》將於6月18日正式開啟為期21天的半週年慶典。",
        publishTime: "2026-06-18",
        link: "",
        content: "<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">3D御劍修仙MMO手遊《問劍長生》將於6月18日正式開啟為期21天的半週年慶典。本次慶典將迎來全方位的福利升級，並將伺服器正式升級為「亞洲服」，實現15地玩家同服混戰。活動期間，玩家簽到即可免費獲得100連抽、自選時裝等好禮，更有「大聖降臨」限時外觀與多重修仙提速福利同步上線。</span></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/92706a3109ddbdd63.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>跨越地域界限 「亞洲服」15地同服混戰</strong><br />\r\n本次半週年慶典的核心更新，在於《問劍長生》正式升級為「亞洲服」。伺服器版圖將大幅擴張，納入韓國、泰國、印尼、澳大利亞等15個地區，實現真正意義上的多語言、多地區同服混戰。<br />\r\n不論是宗門爭霸還是跨服對決，玩家將與來自亞洲各地的修仙高手同台競技，知名實況主「赤鬼伯伯」也將帶隊參戰多地PK，捍衛地區榮耀。這不僅讓修仙世界更加熱鬧，也為跨地域的社交與戰術碰撞帶來了全新可能，真正實現「天涯若比鄰，萬仙共問劍」。</span></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/66056a3109fd5a324.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>半週年福利全面拉滿 簽到即送百抽與外觀</strong><br />\r\n為了回饋廣大仙友的支持，本次慶典拒絕套路，福利全系升級。慶典期間，玩家只需參與每日簽到，即可免費領取100連抽、橙品心法、自選時裝以及紫品飛行器等珍稀道具，助力道友無門檻破境飛升。</span></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/83286a310ab0dd7ab.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p><br />\r\n<span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">此外，經典傳奇「大聖」也將限時降臨修仙世界。玩家可於慶典中解鎖限定外觀，身披鬥戰勝佛時裝、手握金箍棒、腳踏筋斗雲，在3D修仙大世界中橫掃千軍，體驗極致的戰鬥快感。</span></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/16606a310a85adadc.png\" style=\"height:262px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>修行全面提速 0元購與千萬好禮回饋老友</strong><br />\r\n除了豐厚的外顯與抽卡福利，遊戲內的修行節奏也將全面提速。活動期間，秘境掛機與擊殺怪物的掉落收益翻倍，修行之路事半功倍。諸天幣競猜獎勵加碼50%，諸天商店更限時開啟5折優惠。同時推出「慶典手冊」0元購活動，購買手冊所消耗的資源將在後續全部返還。<br />\r\n針對老玩家回歸與新玩家加入，官方也準備了重磅好禮。邀請老友回歸，雙方均可獲得專屬大禮，最高可贏取價值12999元代金券的丰厚奖励；新玩家加入則可額外獲得加碼100抽與3套精美時裝。此外，參與邀新活動還有機會抽取Switch2等實體大獎。</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">《問劍長生》半週年「亞洲服」慶典將於6月18日震撼開啟。御劍破雲，萬仙齊聚，誠邀各位道友共赴全新修仙紀元！</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方粉絲團：<a href=\"https://www.facebook.com/SwordImmortal.TW/\"><span style=\"color:#3498db\">https://www.facebook.com/SwordImmortal.TW/</span></a><br />\r\nIOS 版下載連結：<a href=\"https://apps.apple.com/tw/app/id6744726523\"><span style=\"color:#3498db\">https://apps.apple.com/tw/app/id6744726523</span></a><br />\r\nAndroid 版下載連結：<a href=\"https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn\"><span style=\"color:#3498db\">https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn</span></a></span></span></span></p>\r\n",
      },
      {
        id: "182",
        category: "11",
        imageUrl: "assets/img/apiupload/20260130/6444697c809cc21e7.jpg",
        title: "MyCard春節聯促公告",
        resume: "✦MyCard儲值活動進行中✦\r\n活動時間：2026/2/2 10:00 – 2026/3/1 23:59\r\n活動內容：活動期間，使用MyCard任一付費方式，單筆成功儲值指定面額至《問劍長生》遊戲帳...",
        publishTime: "2026-01-30",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\"><strong>✦MyCard儲值活動進行中✦</strong><br />\r\n活動時間：2026/2/2 10:00 &ndash; 2026/3/1 23:59<br />\r\n活動內容：活動期間，使用MyCard任一付費方式，單筆成功儲值指定面額至《問劍長生》遊戲帳號中，即可獲得虛寶回饋。</span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\"><strong>✦MyCard馬上爽過年 春節加碼✦</strong><br />\r\n[第一重] 儲值雙重回饋，天天抽5000點<br />\r\n活動時間：2026/2/2 10:00 &ndash; 2026/3/1 23:59<br />\r\n活動內容：活動期間，單筆購買MyCard 1000點(含)以上並成功儲值至遊戲內，即可憑卡號/交易序號參加抽獎，有機會獲得MyCard折價券或點數，還有最高MyCard 5000點等著你！</span></span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\">[第二重] 春節加碼抽發財金6666元<br />\r\n活動時間：2026/2/15 &ndash; 2026/2/22<br />\r\n活動內容：春節期間，單筆購買MyCard 1000點(含)以上並成功儲值，再加抽發財金6666元、電競周邊、S26 Ultra等實體好禮。<br />\r\n&rarr; 活動詳情：<a href=\"https://My24.tw/JoX837\">https://My24.tw/JoX837</a></span></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260130/6557697c869d8af48.jpg\" style=\"height:500px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\"><strong>✦7-ELEVEN加碼活動✦</strong><br />\r\n活動時間：即日起 &ndash; 2026/3/3 23:59<br />\r\n活動內容：至全台7-ELEVEN購買MyCard點數，於結帳時報7-ELEVEN會員就能集點。點數可至OP APP內兌換抽獎券，有機會抽中MSI電競筆電、PS5、MyCard 10,000 點等好禮！<br />\r\n&rarr; 活動詳情：<a href=\"https://My24.tw/j3ie5q\">https://My24.tw/j3ie5q</a></span></span></span></p>\r\n",
      },
      {
        id: "181",
        category: "12",
        imageUrl: "assets/img/apiupload/20261123/70546b03d5a411624.jpg",
        title: "《問劍長生》3D 御劍修仙 MMO 今日正式上線！開服豐富豪禮活動開啟",
        resume: "由《一念逍遙》同廠商 LTGAMES GLOBAL 發行、河流遊戲代理的 3D 御劍空戰 MMO 修仙手遊《問劍長生》於今日（11 月 27 日）正式開服，台、港、澳、新、馬、韓 6 大地區雙平台開放...",
        publishTime: "2025-11-27",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">由《一念逍遙》同廠商 LTGAMES GLOBAL 發行、河流遊戲代理的 3D 御劍空戰 MMO 修仙手遊《問劍長生》於今日（11 月 27 日）正式開服，台、港、澳、新、馬、韓 6 大地區雙平台開放下載。<br />\r\n公測同步開放多項豪禮活動，邀請全體仙長即刻踏入修仙世界，展開自己的證道之旅。</span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/3402692979957f1bb.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>開服豪禮全兌現 百抽、時裝、黃金周邊領不停</strong><br />\r\n《問劍長生》釋出多項上市好禮，幫助玩家無門檻修仙，輕鬆升級破境。新玩家開局即可領取大量成長資源，七日簽到活動可領百抽，十日簽到領至寶，修仙進度一步起飛。</span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/7026692979abb7eff.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方社群還開展仙榜爭鋒活動，參與即有機會獲得象徵吉兆的 999 純金開運符、iPhone 17 Pro Max、索尼耳機等實物大獎。</span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/7938692979c07204c.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方儲值平台也於今日同步開放，提供最高 5% 返利與仙玉加贈。累儲還有額外限定獎勵，可獲得限定時裝、專屬變色髮型與稀有終結秘寶，助玩家在外觀與戰力上全面進階。</span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>自由御劍跨域探索 漫遊 3D 修仙大世界</strong></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/3214692979d895c80.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">遊戲以全 3D 技術重現六域山海、古宗遺跡與雲端秘境，並支援全地形御劍飛行，玩家可穿梭修仙秘境、直上雲層，不受地形限制。與傳統修仙遊戲不同，《問劍長生》設計了橫直雙模式自由切換，戰鬥時可採橫屏視野加強沉浸感，日常探索則以直屏輕鬆操作。<br />\r\n百人同屏的御劍之戰已於今日同步開打，仙長們可加入宗門，共乘戰舟挑戰上古兇獸。雷、火、劍三系皆可隨角色自由切換，多種法寶、法相、靈獸組合讓每位玩家打造獨有的修仙流派。</span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>AI 修煉全面啟動 離線也能穩定升級</strong></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/6762692979f24d1c0.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">本次公測版本啟用 AI 修煉功能，無論線上或離線，角色都能持續累積修為與戰力。<br />\r\n對應現代玩家的生活節奏，戰鬥、副本、收集與日常任務都能以更輕鬆的方式完成，而單手操作模式與可自動調整的掛機節奏，也讓玩家在通勤、上班或課間都能保持進度。</span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>全新副本自由交易 修仙與致富兩不誤</strong></span></span><br />\r\n&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/242269297a0ce3baf.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">公測同步開放全新副本內容，玩家可以與夥伴深入星墟古地尋寶， 還有機會獲得金色、紅色稀有道具寶箱。<br />\r\n遊戲內建自由交易系統，玩法中獲得的裝備與珍稀物資可自由上架販售，讓玩家在修行之餘，也能透過市場獲得可觀收益。休閒玩家也能一邊冒險、一邊累積資源，在修仙與經營之間取得輕鬆平衡。</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">《問劍長生》自今日起正式營運，無論是熱愛探索大世界、享受 PVP 對戰、偏好掛機養成或追求團隊合作的玩家，都能在這片修仙天地中找到自己的道路。<br />\r\n御劍破雲，長生啟程&mdash;&mdash;今日就加入《問劍長生》，與萬千仙長共證大道！</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<hr />\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方粉絲團：<a href=\"https://www.facebook.com/SwordImmortal.TW/\">https://www.facebook.com/SwordImmortal.TW/</a><br />\r\nIOS 版下載連結：<a href=\"https://apps.apple.com/app/6744726523\">https://apps.apple.com/app/6744726523</a><br />\r\nAndroid 版下載連結：<a href=\"https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn\">https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn</a></span></span></p>\r\n",
      },
      {
        id: "180",
        category: "12",
        imageUrl: "assets/img/apiupload/20251128/4721692978942b2d0.png",
        title: "《問劍長生》3D御劍修仙MMO上市倒計時7天，邀你共赴修仙盛世",
        resume: "由《一念逍遙》同廠商 LTGAMES GLOBAL 發行、河流遊戲代理的 3D 御劍空戰 MMO 修仙手遊《問劍長生》將於 11 月 27 日正式上線，事前預約開啟中。\r\n\r\n \r\n\r\n\r\n\r\n \r\n...",
        publishTime: "2025-11-21",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">由《一念逍遙》同廠商 LTGAMES GLOBAL 發行、河流遊戲代理的 3D 御劍空戰 MMO 修仙手遊《問劍長生》將於 11 月 27 日正式上線，事前預約開啟中。</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/8552692976fea20a3.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">《問劍長生》日前榮獲 App Store「Today 精選推薦」，以高品質 3D 畫面與自由御劍玩法脫穎而出，成為近期備受矚目的修仙手遊。</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/5590692977152ffc2.jpg\" style=\"height:871px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">真 3D 雲端修仙大世界 御劍凌空無界探索</span></span></strong></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/29566929772f960ec.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">《問劍長生》以高品質 3D 引擎構築壯闊山河與雲端秘境，玩家可御劍飛行、縱橫九天，體驗無體力限制的自由修仙冒險。<br />\r\n&nbsp;雷、火、劍三系職業可自由切換，搭配法相、靈獸與法寶策略出擊，戰鬥畫面流暢激烈。橫直畫面可隨心切換，無論賞景或激戰，皆能沉浸其中。</span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>AI 掛機修煉輕鬆起飛 忙碌也能穩定飛</strong></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/95466929777089326.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">《問劍長生》導入 AI 代打與離修煉系統，無論忙碌或閒暇，都能穩定積累修為與戰力。 遊戲支援單手操作與橫屏沉浸模式，讓仙長能以最自在的節奏修煉、刷金、挑戰副本，輕鬆享受無壓修仙的樂趣。<br />\r\n全新副本活動可組隊刷金、尋寶開箱，自由上架交易換取資源，修仙與致富兩不誤。&nbsp;<br />\r\n上市更贈送豐厚新手資源，連續登入七日即可領取百抽大禮，新手小白也能一路飛升。</span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>六域同屏開戰 跨服競技全面開放</strong></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/3721692977c8c7698.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">正式上線後，遊戲將開放台、港、澳、新、馬、韓等六域跨服戰場。百人空戰即將全面打響，仙長可結盟宗門、共乘戰舟、誅伐上古兇獸，在真實即時的跨服對戰中爭奪榮耀。</span></span></p>\r\n\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>上線福利全面解鎖 豪禮開局送不停</strong></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/8780692977e15c3e9.png\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方預約頁現正開放，完成預約即可領取海量遊戲內虛寶。參與官方社群活動，抽 iPhone 17 Pro Max 和 PS5 等實物豪禮！公測期間參與沖榜，還有機會獲得純金開運符。<br />\r\n官方儲值平台亦將於公測同步開放，最高享 5% 返利與仙玉加贈！累積儲值更可解鎖限定時裝、髮型與終結秘寶，全面提升外觀與戰力！</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/6256692977fc49713.jpg\" style=\"height:281px; width:500px\" /></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>七日倒數啟動 邀你共赴修仙盛世</strong><br />\r\n距離正式開服僅剩 7 天，官方於倒數期間釋出多項實機影片，帶領仙長搶先窺探世界觀與遊戲玩法。<br />\r\n想在開服即登仙界巔峰的仙長，別忘了立即完成預約、關注官方粉絲專頁與頻道。<br />\r\n11 月 27 日，共證長生！</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<hr />\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">事前預約頁面：<a href=\"https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh\">https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh</a><br />\r\n官方粉絲團：<a href=\"https://www.facebook.com/SwordImmortal.TW/\">https://www.facebook.com/SwordImmortal.TW/</a><br />\r\nIOS 版預先註冊連結：<a href=\"https://apps.apple.com/app/6744726523\">https://apps.apple.com/app/6744726523</a><br />\r\nAndroid 版預先註冊連結：<a href=\"https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn\">https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn</a></span></span></p>\r\n",
      },
      {
        id: "178",
        category: "11",
        imageUrl: "assets/img/apiupload/20251118/6344691c1f8b7627e.png",
        title: "妖獸精魄",
        resume: "妖獸精魄",
        publishTime: "2025-11-18",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">仙長道啟：<br />\r\n各位仙長在祕境或萬妖深淵中，若擊敗收錄於《紫微封妖錄》中可奪魄的妖獸，可使用封妖珠進行奪魄。<br />\r\n每次奪魄會進行 3 次封印判定​：<br />\r\n判定成功 0 次​：將獲得少量殘魄，​不獲得該精魄的奪魄熟練度。<br />\r\n判定成功 1 次​：將獲得若干殘魄，並獲得該精魄的奪魄熟練度。<br />\r\n判定成功 2 次​：將獲得更多殘魄，並獲得該精魄的更多奪魄熟練度。<br />\r\n判定成功 3 次​：直接獲得完整精魄。<br />\r\n當一個精魄的奪魄熟練度滿值後，下次奪魄必定成功，此時推薦使用低品質的封妖珠進行奪魄。</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img alt=\"\" src=\"assets/img/apiupload/20251118/1705691c202bd53c1.png\" style=\"height:1113px; width:500px\" /></span></span></p>\r\n",
      },
      {
        id: "172",
        category: "11",
        imageUrl: "assets/img/apiupload/20251029/18466901cc08e13d8.png",
        title: "測試回饋公告",
        resume: "非常感謝大家參加《問劍長生》的測試。",
        publishTime: "2025-10-29",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">各位仙長好！<br />\r\n&nbsp;<br />\r\n非常感謝大家參加《問劍長生》的測試。本次測試為刪檔付費測試，您對本次測試的參與、以及測試期間的儲值金額將在公測服按照以下規則進行回饋，請仔細閱讀以下規則，非常感謝！<br />\r\n&nbsp;<br />\r\n獎勵內容一覽<br />\r\n&middot; 所有參加過測試的仙長皆可在公測服獲得限定上品稱號【再問長生】<br />\r\n&middot; 所有參加過測試並且測試期間帳號儲值金額&gt;0的仙長皆可在公測服獲得限定極品稱號【轉世金仙】以及儲值回饋。<br />\r\n&nbsp;<br />\r\n儲值回饋計算規則<br />\r\n&middot; 同一帳號下，歷次測試所有角色的儲值金額總和，將在公測服按照$0.99:6的比例退還【仙玉】，並分階比例退還【代金券】，代金券可用於購買遊戲內所有付費項目（有小數點則無條件捨去）<br />\r\n&bull; 儲值金額≦$150的部分將按照1:1.5的比例退還代金券。<br />\r\n&bull; $150&lt;儲值金額≦$500的部分將按照1:1.2的比例退還代金券。<br />\r\n&bull; 儲值金額&gt;$500的部分將按照1:1.05的比例退還代金券。<br />\r\n<span style=\"color:#c0392b\"><span style=\"line-height:2\">&bull; 由於我們將在正式上市時調降繁中服遊戲內部分價位價格，因此我們會為所有參與測試並於測試期間儲值金額大於 0 的仙長的所有角色儲值金額，乘上 1.07 的補償係數後，作為仙長最終的儲值金額。若仙長在測試期間儲值 $100，我們將會以 $107 的金額為您計算儲值回饋。</span></span><br />\r\n&nbsp;<br />\r\n&middot; 舉例說明：<br />\r\n例一：仙長甲在本次測試期間用同一帳號創建了兩個角色，角色一儲值$69.99，角色二儲值$99.99，<span style=\"color:#c0392b\">計算補償係數後總儲值金額為 ($69.99+$99.99)*1.07=$181.88</span></span></span><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">。仙長甲若在公測服繼續使用該帳號遊玩，可退還仙玉*1103【181.88/0.99*6=1103】，以及26326代金券【($150/0.99*99*1.5)+($31.88/0.99*99*1.2)=22500+3826=26326】。</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">回饋領取方式<br />\r\n&middot; 內測參與獎勵（上品稱號）將由系統透過郵件自動發放至公測服的角色。<br />\r\n&middot; 內測儲值回饋（仙玉、代金券、極品稱號）將在公測服角色到達築基期後，透過長生閣內的活動介面進行領取，且只能領取至與內測同一帳號下的1名公測服角色，無法由多名角色重複領取。<br />\r\n&middot; 上述內容一旦確認領取將無法取消，請仙長們提前確認領取的角色哦~<br />\r\n&middot; 建議綁定Facebook帳號，這樣即使仙長在測試期間使用安卓遊玩，但在公測期間想使用iOS遊玩，也可以保留同一SID帳號領取回饋哦~<br />\r\n&nbsp;<br />\r\n其他注意事項<br />\r\n&middot; 所有付費儲值，包括購買代金券、金闕玉頁、儲值平台儲值等都會依購買價格統一計入儲值金額。<br />\r\n&middot; 回饋所取得的代金券僅可用於付費項目的全額支付，無法用於抵扣單一付費項目的部分金額。例如等值於$4.99的代金券僅可用於直接購買小於等於$4.99的商品，而無法將原本$9.99的付費項目抵扣至$4.99。<br />\r\n&middot; 在確認領取前，請務必確認您的回饋內容是否有異常，有需要時可前往遊戲內【人物-設定-問題回饋】聯絡客服查證，我們會盡快協助處理，以免造成不必要的損失。<br />\r\n&middot; 正式公測上線時的實際領取時間及領取規則請留意後續公告說明。<br />\r\n&nbsp;<br />\r\n望與仙長同登大道，共赴長生！<br />\r\n&nbsp;<br />\r\n雲尾真君</span></span></p>\r\n",
      },
      {
        id: "157",
        category: "12",
        imageUrl: "assets/img/apiupload/20251014/690468ee3e95c4d53.png",
        title: "全球首創3D御劍空戰MMO《問劍長生》事前預約開跑 搶先鎖定修仙豪禮",
        resume: "由《一念逍遙》同廠商 LTGAMES GLOBAL發行、河流遊戲代理的全球首創3D御劍空戰MMO修仙手遊《問劍長生》，於10月17日正式開啟事前預約，並於11月27日正式上線。",
        publishTime: "2025-10-17",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">由《<a href=\"https://acg.gamer.com.tw/search.php?encode=utf8&amp;kw=%E4%B8%80%E5%BF%B5%E9%80%8D%E9%81%99\">一念逍遙</a>》同廠商 LTGAMES GLOBAL發行、河流遊戲代理的全球首創3D御劍空戰MMO修仙手遊《問劍長生》，於10月17日正式開啟事前預約，並於11月27日正式上線。</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">完成事前預約的玩家將可獲得海量遊戲內道具作為獎勵，參與官方社群活動還有機會抽取iphone17pro max、ps5、索尼頭戴式耳機等實物豪禮，助力仙長在修仙之旅中御劍縱橫，搶佔先機。</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img src=\"assets/img/apiupload/20251014/653068ee3eb55b9cf.jpg\" style=\"height:394px; width:700px\" /></span></span></p>\r\n\r\n<p style=\"text-align:center\">&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>■遊戲亮點搶先報，修仙之路快人一步！</strong></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img src=\"assets/img/apiupload/20251014/724868ee3f3320631.jpg\" style=\"height:415px; width:1400px\" /></span></span></p>\r\n\r\n<p style=\"text-align:center\">&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">◆ 御劍空戰三系职业兼修　全景3D突破地表爽感拉滿</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">《問劍長生》以高品質3D引擎打造壯闊云端修仙大世界，玩家可以御劍飛天、自由穿梭於雲端秘境，體驗真正無體力限制的凌空激戰！雷、火、劍三系職業可0成本自由切換，搭配法相、靈獸與法寶等策略出擊，戰鬥表現千變萬化。橫豎屏模式隨心切換，無論激戰或賞景，都能沉浸感滿滿，感受突破地表的爽快。</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">◆ 六域同屏激戰開打　跨服競猜嗆聲韓國！</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">遊戲支援華語（台、港、澳、新、馬）與韓語兩大伺服器同屏開戰，百人空戰重現小說級壯闊戰場！仙長可加入宗門、共乘戰舟協力誅敵，也能挑戰上古妖獸、奪取秘境靈蘊與珍稀資源。更有跨服0成本競猜戰局玩法，與韓國對手互動開嗆，真實還原熱血修仙的對抗舞台，無論是單挑稱王還是團戰奪冠，都有機會登上仙界榮耀巔峰。</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">◆掛機修煉猛漲戰力　組隊刷金爽开宝箱！</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">內建AI代打＋離線掛機系統，可以隨時隨地解放雙手自動積累修為，穩定收取資源提升戰力。玩家可依喜好選擇單手輕鬆操作或橫屏沉浸體驗，以最自在的節奏展開修煉之旅。</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">同時，新副本活動支持組隊刷金與寶箱自由上架交易，不用爆肝就能替自己賺進滿滿修仙資金，真正實現輕鬆又有收益的修仙日常！</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>■預約福利大揭密，開服豪禮爽拿不停！</strong></span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img src=\"assets/img/apiupload/20251014/810068ee3f586d7f5.jpg\" style=\"height:394px; width:700px\" /></span></span></p>\r\n\r\n<p style=\"text-align:center\">&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方預約頁現正開放，完成預約即可領取海量遊戲內虛寶，達成里程碑更有多重好禮加碼，公測再送免費功法百抽與限定時裝等豐厚獎勵！</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">同時關注官方社群參與活動，還有機會抽中 iPhone 17 Pro Max、PS5、索尼耳機等實物豪禮，公測後更有開運足金周邊加碼放送。</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方儲值平台亦將於公測同步開放，最高享 5% 返利與仙玉加贈！</span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">更多訊息可關注官方粉絲專頁或加入官方頻道，助力仙長福利全面升級，開局即天驕！</span></span></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方預約頁：<a href=\"https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh\">https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh</a></span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方Facebook：<a href=\"https://www.facebook.com/SwordImmortal.TW/\">https://www.facebook.com/SwordImmortal.TW/</a></span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方Discord:<a href=\"https://discord.gg/sWUEGpb6E4\">https://discord.gg/sWUEGpb6E4</a></span></span></p>\r\n\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">官方LINE社群：<a href=\"https://line.me/ti/g2/yl88Kjew2PMGlBouKAw-nJ1dEG2NI7Ife1881A?utm_source=invitation&amp;utm_medium=link_copy&amp;utm_campaign=default\">https://line.me/ti/g2/yl88Kjew2PMGlBouKAw-nJ1dEG2NI7Ife1881A?utm_source=invitation&amp;utm_medium=link_copy&amp;utm_campaign=default</a></span></span></p>\r\n",
      },
    ],
  },
  // Các câu thông báo
  messages: {
    // Thông báo khi không gọi được API
    busy: "當前活動火爆，請稍後再試~",
    // Thông báo khi không tìm thấy tin
    notFound: "Not Found",
  },
};
