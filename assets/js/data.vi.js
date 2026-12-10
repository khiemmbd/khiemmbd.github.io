/* =====================================================================
   DỮ LIỆU MẪU – tiếng Việt (vi)
   ---------------------------------------------------------------------
   Bản dịch tiếng Việt của data.js, cấu trúc và tên khóa giống hệt.
   Ảnh, màu, vị trí giữ nguyên; chỉ chữ (tiêu đề, mô tả, nội dung tin,
   thông báo...) được dịch. Chữ nằm trong ảnh vẫn là tiếng Trung.

   Mỗi ngôn ngữ là một file và đăng ký vào window.MOCK_DATA theo mã ngôn ngữ:
     data.js      -> MOCK_DATA['zh-tw']
     data.vi.js   -> MOCK_DATA['vi']         (file này)
   ===================================================================== */
window.MOCK_DATA = window.MOCK_DATA || {};
window.MOCK_DATA['vi'] = {
  init: {
    status: 1,
    data: {
      // Thông tin game
      game: {
        // Mã game – là tham số `game` gửi lên API
        sign: "wjcsasia",
        // Tên game
        name: "Vấn Kiếm Trường Sinh – Server Á",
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
        curLang: "Tiếng Việt",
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
          title: "Vấn Kiếm Trường Sinh – Server Á | Web chính thức | MMO 3D ngự kiếm không chiến",
          kwd: "Vấn Kiếm Trường Sinh, web chính thức, server Á, ngự kiếm, 3D, bay lượn, tải game, đánh giá, không chiến, treo máy, cắm máy, Nhất Niệm Tiêu Dao, Lôi Đình, tiên hiệp, tu tiên, game mobile, RPG, MMO, hướng dẫn, quà tặng, tà tu, Tiên Kiếm, tiên giới, độ kiếp, nạp game, kỷ niệm, tin tức, PC, ưu đãi, hoàn thưởng, server riêng, giao dịch",
          desc: "Buông tay ngự kiếm, không chiến phê tận mây! MMO 3D ngự kiếm không chiến thế hệ mới Vấn Kiếm Trường Sinh – Server Á đang mở cửa công khai và được khen ngợi. Hoạt hình 3D tái hiện những trận không chiến tầm tiểu thuyết, ba hệ nghề đặc sắc tùy ý tu luyện, đối chiến liên vùng, lập đội farm vàng, chỉ cần treo máy là vẫn chiến đấu lên cấp! Hãy cùng trải nghiệm cuộc đời tu tiên của thiên kiêu ngự kiếm!",
        },
        // Menu trên cùng. `id` = "home" để đánh dấu mục đang active. Nếu có `subList` thì thành menu xổ xuống
        headerNavList: [
          {
            id: "home",
            titleCn: "首页",
            title: "Trang chủ",
            href: "/wjcsasia/?lang=vi",
          },
          {
            id: "news",
            titleCn: "新闻",
            title: "Tin tức",
            href: "/wjcsasia/news?lang=vi",
          },
          {
            id: "topup",
            titleCn: "官网儲值",
            title: "Nạp tiền",
            href: "https://gamepay.ltgamesglobal.com/addCredit?cur_game=99&media=W990001&lang=en",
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
          qrName: "Quét mã tải",
          // Nội dung mã QR (link trang tải)
          qrHref: "https://game.ltgamesglobal.com/wjcsasia/download?lang=en",
          // Ảnh nhỏ ở giữa mã QR
          qrIcon: "assets/img/apiupload/20251014/692368edc57c6224a.jpg",
          // Tiêu đề phía trên các nút mạng xã hội trong menu mobile
          followUsText: "Theo dõi chúng tôi",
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
            href: "https://gamepay.ltgamesglobal.com/addCredit?cur_game=99&media=W990001&lang=en",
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
            name: "Bahamut",
            href: "https://forum.gamer.com.tw/B.php?bsn=83086",
            imgBtn: "assets/img/apiupload/20251202/2713692e949f38a26.png",
          },
          {
            name: "Nạp tiền",
            href: "https://wjcsasia.onelink.me/IS9S/cw3izvyk",
            imgBtn: "assets/img/apiupload/20250911/329768c2813321961.png",
          },
        ],
        // Banner xoay phía trên khối tin tức
        homeNewsSlides: [
          {
            name: "Banner tin tức 1",
            href: "/wjcsasia/news/206?lang=vi",
            img: "assets/img/apiupload/20260618/79446a3353fd1a202.png",
          },
          {
            name: "Banner tin tức 2",
            href: "/wjcsasia/news/206?lang=vi",
            img: "assets/img/apiupload/20260618/51686a33540caf147.png",
          },
          {
            name: "Banner tin tức 3",
            href: "/wjcsasia/news/206?lang=vi",
            img: "assets/img/apiupload/20251128/933869297aefe1d9d.png",
          },
          {
            name: "Banner tin tức 4",
            href: "/wjcsasia/news/206?lang=vi",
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
          moreText: "Xem thêm",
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
            name: "Lôi Tu",
            desc: "<p style=\"margin-left:88px\"><img alt=\"\" src=\"assets/img/apiupload/20250918/704068cbc66e1c22b.png\" style=\"height:55px; width:173px\" /></p>\r\n<div style=\"margin-left:96.5px; text-align:justify; color:#50716F;\">\r\nĐặc điểm hệ phái: tăng sát thương theo xác suất, bùng nổ<br />\r\nDòng phái đề xuất: Ngũ Lôi, Thần Tiêu<br />\r\nDòng phái Thái Hư truyền《Thái Hư Huyền Tiêu Lục》, tu ngũ lôi tiên pháp của thượng giới và thần tiêu lôi pháp do Đạo Huyền chân nhân bổ toàn</div>\r\n",
            descMobile: "<p style=\"text-align:right\"><span style=\"line-height:0\"><img alt=\"\" src=\"assets/img/apiupload/20250918/704068cbc66e1c22b.png\" style=\"height:38px; width:120px\" /> \r\n<div style=\"margin-left:45px; text-align: justify; color:#50716F; padding: 5px; box-sizing: border-box;\">\r\nĐặc điểm hệ phái: tăng sát thương theo xác suất, bùng nổ<br />\r\nDòng phái đề xuất: Ngũ Lôi, Thần Tiêu<br />\r\nDòng phái Thái Hư truyền《Thái Hư Huyền Tiêu Lục》, tu ngũ lôi tiên pháp của thượng giới và thần tiêu lôi pháp do Đạo Huyền chân nhân bổ toàn</div>",
            imgName: "assets/img/apiupload/20250912/603568c3cfb0bc58d.png",
            imgNameMobile: "assets/img/apiupload/20250912/413668c3cfb58cc32.png",
            imgSmall: "assets/img/apiupload/20250911/891968c281ad8fa3f.png",
            imgBig1920: "assets/img/apiupload/20250918/621668cbcb658c679.png",
            imgBig768: "assets/img/apiupload/20250918/655768cbcc2de4ea3.png",
          },
          {
            name: "Hỏa Tu",
            desc: "<p style=\"margin-left:88px\"><img alt=\"\" src=\"assets/img/apiupload/20250918/467868cbc6789015f.png\" style=\"height:55px; width:173px\" /></p>\r\n<div style=\"margin-left:96.5px; text-align:justify; color:#50716F;\">\r\nĐặc điểm hệ phái: sát thương diện rộng, thiêu đốt<br />\r\nDòng phái đề xuất: Ly Hỏa, Thiên Lô<br />\r\nPhần Dương là một trong ba hệ phái gốc của Đạo Viện, truyền《Nam Minh Phần Dương Kinh》, tu thiên lô chân hồng của thượng giới và pháp Ly Hỏa do Vân Phòng chân nhân tự sáng tạo. ",
            descMobile: "<p style=\"text-align:right\"><span style=\"line-height:0\"><img alt=\"\" src=\"assets/img/apiupload/20250918/467868cbc6789015f.png\" style=\"height:38px; width:120px\" /> </span></p>\r\n<div style=\"margin-left:45px; text-align: justify; color:#50716F; padding: 5px; box-sizing: border-box;\">\r\nĐặc điểm hệ phái: sát thương diện rộng, thiêu đốt<br />\r\nDòng phái đề xuất: Ly Hỏa, Thiên Lô<br />\r\nPhần Dương là một trong ba hệ phái gốc của Đạo Viện, truyền《Nam Minh Phần Dương Kinh》, tu thiên lô chân hồng của thượng giới và pháp Ly Hỏa do Vân Phòng chân nhân tự sáng tạo. ",
            imgName: "assets/img/apiupload/20250912/301768c3f068d5296.png",
            imgNameMobile: "assets/img/apiupload/20250912/603568c3f06c4ab59.png",
            imgSmall: "assets/img/apiupload/20250912/271768c3f0732e948.png",
            imgBig1920: "assets/img/apiupload/20250918/902268cbcb22917b5.png",
            imgBig768: "assets/img/apiupload/20250918/284168cbcc35c5bb9.png",
          },
          {
            name: "Kiếm Tu",
            desc: "<p style=\"margin-left:88px\"><img alt=\"\" src=\"assets/img/apiupload/20250918/971068cbc681adec0.png\" style=\"height:55px; width:173px\" /></p>\r\n<div style=\"margin-left:96.5px; text-align:justify; color:#50716F;\">\r\nĐặc điểm hệ phái: đơn thể, phá khiên, trảm sát<br />\r\nDòng phái đề xuất: Trùng Quang, Phục Long<br />\r\nLà dòng phái giỏi dùng kiếm, Chân Vũ là một trong ba hệ phái gốc của Đạo Viện, truyền《Chân Vũ Lương Nghiệp Quyết》, tu Trùng Quang kiếm của thượng giới và Phục Long kiếm pháp do Thuần Dương chân nhân tự sáng tạo",
            descMobile: "<p style=\"text-align:right\"><span style=\"line-height:0\"><img alt=\"\" src=\"assets/img/apiupload/20250918/971068cbc681adec0.png\" style=\"height:38px; width:120px\" /> </span></p>\r\n<div style=\"margin-left:45px; text-align: justify; color:#50716F; padding: 5px; box-sizing: border-box;\">\r\nĐặc điểm hệ phái: đơn thể, phá khiên, trảm sát<br />\r\nDòng phái đề xuất: Trùng Quang, Phục Long<br />\r\nLà dòng phái giỏi dùng kiếm, Chân Vũ là một trong ba hệ phái gốc của Đạo Viện, truyền《Chân Vũ Lương Nghiệp Quyết》, tu Trùng Quang kiếm của thượng giới và Phục Long kiếm pháp do Thuần Dương chân nhân tự sáng tạo",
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
          copyright: "<div class=\"footer-box\">\r\n                <div class=\"icon-logo\">\r\n                    <a href=\"javascript:;\">\r\n                        <img src=\"assets/img/common/images/sprite-common.png\" alt=\"\">\r\n                    </a>\r\n                </div>\r\n                <div class=\"footer-txt\">\r\n                    <p>Bản quyền ©2025 LTGAMES GLOBAL. Giữ mọi quyền.<br>\r\n*Trò chơi có chứa yếu tố bạo lực (nhân vật hoạt hình chiến đấu) và kết hôn ảo, theo Quy định quản lý phân cấp phần mềm trò chơi được xếp hạng hướng dẫn 12 tuổi trở lên.<br>\r\n*Trò chơi miễn phí; trong trò chơi có dịch vụ trả phí để mua tiền game ảo, vật phẩm, v.v.<br>\r\n*Vui lòng quản lý thời gian chơi, tránh sa đà vào trò chơi.<br>\r\n                </div>\r\n            </div>",
          // Nội dung banner cookie (HTML)
          cookie: "Xin chào! Chào mừng bạn đến với website của chúng tôi. Nếu bạn tiếp tục truy cập, tức là bạn đồng ý với quy định sử dụng Cookie của chúng tôi. Để biết thêm thông tin, vui lòng tham khảo <a href=\"https://game.ltgamesglobal.com/privacy?lang=en\"  target=\"_blank\">Chính sách quyền riêng tư</a> của chúng tôi.",
          // Màu link trong banner cookie
          cookieLinkColor: "1,1,1,1",
          // Màu nền banner cookie
          colorCookieBg: "255,255,255,1",
          // Màu chữ banner cookie
          colorCookieTxt: "1,0,0,1",
          // Màu nút đồng ý
          colorCookieBtn: "255,165,87,1",
          // Chữ nút đồng ý
          CookieBtnYes: "Đồng ý",
          // Chữ nút từ chối
          CookieBtnNo: "Từ chối",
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
        name: "Banner tin tức 1",
        href: "/wjcsasia/news/206?lang=vi",
        img: "assets/img/apiupload/20260618/79446a3353fd1a202.png",
      },
      {
        name: "Banner tin tức 2",
        href: "/wjcsasia/news/206?lang=vi",
        img: "assets/img/apiupload/20260618/51686a33540caf147.png",
      },
      {
        name: "Banner tin tức 3",
        href: "/wjcsasia/news/206?lang=vi",
        img: "assets/img/apiupload/20251128/933869297aefe1d9d.png",
      },
      {
        name: "Banner tin tức 4",
        href: "/wjcsasia/news/206?lang=vi",
        img: "assets/img/apiupload/20260618/58816a335428b0ecf.png",
      },
    ],
    // Danh mục tin. `id` = 0 là "Tất cả"; id là số hay chuỗi đều được
    category: [
      {
        id: 0,
        name: "Tất cả",
      },
      {
        id: "12",
        name: "Tin tức",
      },
      {
        id: "11",
        name: "Thông báo",
      },
    ],
    // Toàn bộ tin của site. Nhập tin ở đây một lần là đủ: trang chủ, danh sách tin và chi tiết tin đều lấy từ đây.
    // Trang chủ: mỗi danh mục 4 tin mới nhất. Danh sách: 10 tin mỗi trang.
    items: [
      {
        id: "217",
        category: "11",
        imageUrl: "assets/img/apiupload/20261008/81156ac73391a7261.png",
        title: "【Server open beta】Giải thích điều chỉnh tính năng xóa tin nhắn trò chuyện ",
        resume: "【Server open beta】Giải thích điều chỉnh tính năng xóa tin nhắn trò chuyện ",
        publishTime: "2026-10-08",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Chào các đạo hữu!&nbsp;</span></span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Để tối ưu hiệu năng vị diện và đảm bảo trải nghiệm chơi game của các đạo hữu trên【server open beta】, chúng tôi dự định sau bản cập nhật ngày 8/11/2026 sẽ định kỳ thực hiện xóa lịch sử trò chuyện truyền âm (bao gồm văn bản, hình ảnh và biểu cảm); vui lòng chụp màn hình lưu lại nội dung trò chuyện truyền âm cần giữ trước thời điểm này, quy tắc xóa cụ thể như sau:&nbsp;</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">1. Hệ thống sẽ kiểm tra khi bạn đăng nhập; nếu lịch sử trò chuyện truyền âm trong tài khoản của bạn đã quá 30 ngày kể từ lần dọn trước hoặc chưa từng được dọn, hệ thống sẽ thực hiện dọn một lần.&nbsp;</span></span></span><br />\r\n<span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">2. Tính đến thời điểm thực hiện dọn, những nội dung trò chuyện truyền âm trong game đã quá 90 ngày sẽ bị xóa và không thể khôi phục sau khi xóa.&nbsp;</span></span></span><br />\r\n<span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">3. Xin lưu ý: tin nhắn sau khi đủ 90 ngày sẽ không bị xóa ngay; chỉ khi bạn đăng nhập và thỏa mãn điều kiện kích hoạt nêu trên thì mới xóa, nên thời điểm xóa thực tế có thể muộn hơn thời điểm tin nhắn truyền âm được gửi hoặc nhận đủ 90 ngày.&nbsp;</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"line-height:2\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Nếu có thắc mắc, có thể liên hệ【Bộ phận chăm sóc khách hàng】bất cứ lúc nào.</span></span></span></p>",
      },
      {
        id: "212",
        category: "11",
        imageUrl: "assets/img/apiupload/20260825/80696a8d3cdaafb2c.png",
        title: "Giải thích điều chỉnh tính năng ẩn nhân vật",
        resume: "Giải thích điều chỉnh tính năng ẩn nhân vật",
        publishTime: "2026-08-25",
        link: "",
        content: "<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Để tối ưu hiệu năng vị diện và đảm bảo trải nghiệm chơi game của các đạo hữu trên【server open beta】, chúng tôi dự kiến điều chỉnh một phần tính năng ẩn nhân vật trong đợt bảo trì vị diện ngày 26/8, quy tắc cụ thể như sau:</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;1. Trước đây nhân vật sau 60 ngày không đăng nhập sẽ vào danh sách ẩn, nay điều chỉnh thành: nhân vật quá 14 ngày không đăng nhập sẽ vào danh sách ẩn;</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;2. Tài khoản lâu không đăng nhập (trên 60 ngày), đồng thời tài khoản không có bất kỳ lịch sử nạp tiền nào và tất cả nhân vật trong tài khoản đều có cảnh giới thấp hơn giai đoạn đầu Phản Hư, thì nhân vật sẽ tạm thời bị ẩn, không hiển thị trong danh sách máy chủ;</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;Nếu đạo hữu không muốn nhân vật trong tài khoản vào danh sách ẩn hoặc bị ẩn, có thể đăng nhập nhân vật một lần trước khi điều kiện kích hoạt là tránh được việc nhân vật vào danh sách ẩn hoặc bị ẩn! Nếu có vấn đề liên quan đến nhân vật bị ẩn không hiển thị, có thể liên hệ【Bộ phận chăm sóc khách hàng】bất cứ lúc nào để được tư vấn và phản hồi xử lý.</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">&nbsp; &nbsp; &nbsp; &nbsp;Mong được cùng các đạo hữu bước lên đại đạo, cùng hướng tới trường sinh!</span></span></span></p>",
      },
      {
        id: "206",
        category: "12",
        imageUrl: "assets/img/apiupload/20261123/73006b03d5bb72053.jpg",
        title: "Vấn Kiếm Trường Sinh kỷ niệm nửa năm nâng cấp thành「Server Á」, tung quà 21 ngày, mở màn đại chiến 15 khu vực",
        resume: "Mobile game MMO tu tiên ngự kiếm 3D Vấn Kiếm Trường Sinh sẽ chính thức khai mạc lễ kỷ niệm nửa năm kéo dài 21 ngày vào ngày 18/6.",
        publishTime: "2026-06-18",
        link: "",
        content: "<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Mobile game MMO tu tiên ngự kiếm 3D Vấn Kiếm Trường Sinh sẽ chính thức khai mạc lễ kỷ niệm nửa năm kéo dài 21 ngày vào ngày 18/6. Lần kỷ niệm này mang đến nâng cấp quyền lợi toàn diện, đồng thời máy chủ chính thức được nâng cấp thành「Server Á」, biến thành hiện thực đại chiến chung máy chủ giữa người chơi 15 khu vực. Trong thời gian sự kiện, người chơi điểm danh là nhận miễn phí 100 lượt quay liên hoàn, thời trang tự chọn cùng nhiều quà tặng; ngoài ra còn có ngoại hình giới hạn thời gian「Đại Thánh Giáng Lâm」và nhiều quyền lợi tăng tốc tu tiên cùng ra mắt.</span></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/92706a3109ddbdd63.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Vượt qua ranh giới địa lý –「Server Á」15 khu vực cùng máy chủ đại chiến</strong><br />\r\nCập nhật cốt lõi của lễ kỷ niệm nửa năm lần này là Vấn Kiếm Trường Sinh chính thức nâng cấp thành「Server Á」. Bản đồ máy chủ sẽ được mở rộng mạnh, đưa vào Hàn Quốc, Thái Lan, Indonesia, Úc… tổng cộng 15 khu vực, thực hiện đại chiến cùng máy chủ đa ngôn ngữ, đa khu vực theo đúng nghĩa.<br />\r\nDù là tranh bá tông môn hay đối đầu liên máy chủ, người chơi sẽ cùng tranh tài với những cao thủ tu tiên từ khắp châu Á; streamer nổi tiếng「Xích Quỷ Bá Bá」cũng sẽ dẫn đội tham chiến PK nhiều khu vực, bảo vệ vinh quang địa phương. Điều này không chỉ khiến thế giới tu tiên sôi động hơn mà còn mang đến khả năng hoàn toàn mới cho giao lưu và va chạm chiến thuật giữa các vùng, thực sự biến câu nói「Thiên nhai nhược tỉ lân, vạn tiên cộng vấn kiếm」(dù cách xa trời vẫn như kề bên, vạn vị tiên nhân cùng đến hỏi kiếm) thành hiện thực.</span></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/66056a3109fd5a324.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Kỷ niệm nửa năm: quyền lợi đẩy lên tối đa – Điểm danh là tặng 100 lượt quay và ngoại hình</strong><br />\r\nĐể tri ân sự ủng hộ của đông đảo đạo hữu, lễ kỷ niệm lần này không chơi chiêu trò, quyền lợi được nâng cấp toàn hệ. Trong thời gian lễ kỷ niệm, người chơi chỉ cần tham gia điểm danh hằng ngày là nhận miễn phí 100 lượt quay liên hoàn, tâm pháp phẩm cam, thời trang tự chọn cùng vật phẩm bay phẩm tím và nhiều đạo cụ quý hiếm, giúp đạo hữu phá cảnh bay lên không rào cản.</span></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/83286a310ab0dd7ab.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p><br />\r\n<span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Ngoài ra, huyền thoại kinh điển「Đại Thánh」cũng sẽ giới hạn thời gian giáng lâm thế giới tu tiên. Người chơi có thể mở khóa ngoại hình giới hạn trong lễ kỷ niệm: khoác thời trang Đấu Chiến Thắng Phật, tay cầm gậy Kim Cô Bổng, chân đạp mây Cân Đẩu Vân, quét ngang ngàn quân trong thế giới tu tiên 3D, trải nghiệm cảm giác chiến đấu tột đỉnh.</span></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260616/16606a310a85adadc.png\" style=\"height:262px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Tu hành tăng tốc toàn diện – Mua 0 đồng và ngàn vạn quà lớn tri ân bạn cũ</strong><br />\r\nBên cạnh những ngoại hình và quyền lợi quay thẻ hậu hĩnh, nhịp độ tu hành trong game cũng sẽ được tăng tốc toàn diện. Trong thời gian sự kiện, vật phẩm rơi ra khi treo máy ở bí cảnh và hạ gục quái được nhân đôi, con đường tu hành hiệu quả gấp đôi. Phần thưởng dự đoán Chư Thiên Tệ cộng thêm 50%, cửa hàng Chư Thiên còn mở ưu đãi giảm 50% giới hạn thời gian. Đồng thời ra mắt sự kiện mua「Sổ tay lễ kỷ niệm」giá 0 đồng, tài nguyên tiêu tốn khi mua sổ tay sẽ được hoàn lại toàn bộ sau.<br />\r\nDành cho người chơi cũ quay lại và người chơi mới gia nhập, phía chính thức cũng chuẩn bị những phần quà giá trị. Mời bạn cũ quay lại, cả hai bên đều nhận quà lớn riêng, cao nhất có thể thắng voucher trị giá 12.999; người chơi mới gia nhập còn được cộng thêm 100 lượt quay và 3 bộ thời trang đẹp. Ngoài ra, tham gia sự kiện mời bạn mới còn có cơ hội trúng Switch 2 cùng nhiều giải thưởng thực tế lớn.</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Lễ kỷ niệm nửa năm「Server Á」của Vấn Kiếm Trường Sinh sẽ ấn tượng khai mạc ngày 18/6. Ngự kiếm phá mây, vạn tiên tụ họp, trân trọng mời các đạo hữu cùng bước sang kỷ nguyên tu tiên hoàn toàn mới!</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"line-height:2\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Fanpage chính thức: <a href=\"https://www.facebook.com/SwordImmortal.TW/\"><span style=\"color:#3498db\">https://www.facebook.com/SwordImmortal.TW/</span></a><br />\r\nLink tải bản iOS: <a href=\"https://apps.apple.com/tw/app/id6744726523\"><span style=\"color:#3498db\">https://apps.apple.com/tw/app/id6744726523</span></a><br />\r\nLink tải bản Android: <a href=\"https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn\"><span style=\"color:#3498db\">https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn</span></a></span></span></span></p>",
      },
      {
        id: "182",
        category: "11",
        imageUrl: "assets/img/apiupload/20260130/6444697c809cc21e7.jpg",
        title: "Thông báo sự kiện liên kết Tết của MyCard",
        resume: "✦Sự kiện nạp tiền MyCard đang diễn ra✦\r\nThời gian: 10:00 ngày 2/2/2026 – 23:59 ngày 1/3/2026\r\nNội dung: Trong thời gian sự kiện, thanh toán bằng bất kỳ hình thức nào của MyCard, nạp thành công một lần với mệnh giá chỉ định vào tài khoản game Vấn Kiếm Trường Sinh...",
        publishTime: "2026-01-30",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\"><strong>✦Sự kiện nạp tiền MyCard đang diễn ra✦</strong><br />\r\nThời gian: 10:00 ngày 2/2/2026 &ndash; 23:59 ngày 1/3/2026<br />\r\nNội dung: Trong thời gian sự kiện, thanh toán bằng bất kỳ hình thức nào của MyCard, nạp thành công một lần với mệnh giá chỉ định vào tài khoản game Vấn Kiếm Trường Sinh là nhận được hoàn trả vật phẩm ảo.</span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\"><strong>✦MyCard – Tết này sướng ngay, ưu đãi Tết cộng thêm✦</strong><br />\r\n[Tầng 1] Hoàn trả kép khi nạp, mỗi ngày bốc thăm 5000 điểm<br />\r\nThời gian: 10:00 ngày 2/2/2026 &ndash; 23:59 ngày 1/3/2026<br />\r\nNội dung: Trong thời gian sự kiện, mua MyCard từ 1000 điểm (trở lên) trong một lần và nạp thành công vào game là có thể dùng số thẻ/mã giao dịch để tham gia bốc thăm, có cơ hội nhận voucher giảm giá hoặc điểm MyCard, cao nhất đến 5000 điểm MyCard đang chờ bạn!</span></span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\">[Tầng 2] Ưu đãi Tết cộng thêm: bốc thăm tiền phát tài 6666 Đài tệ<br />\r\nThời gian: 15/2/2026 &ndash; 22/2/2026<br />\r\nNội dung: Trong dịp Tết, mua MyCard từ 1000 điểm (trở lên) trong một lần và nạp thành công, được bốc thăm thêm tiền phát tài 6666 Đài tệ, thiết bị gaming, S26 Ultra cùng nhiều quà tặng thực tế.<br />\r\n&rarr; Chi tiết sự kiện: <a href=\"https://My24.tw/JoX837\">https://My24.tw/JoX837</a></span></span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20260130/6557697c869d8af48.jpg\" style=\"height:500px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><span style=\"line-height:2\"><strong>✦Sự kiện ưu đãi thêm của 7-ELEVEN✦</strong><br />\r\nThời gian: từ hôm nay &ndash; 23:59 ngày 3/3/2026<br />\r\nNội dung: Đến 7-ELEVEN trên toàn Đài Loan mua điểm MyCard, khi thanh toán báo số hội viên 7-ELEVEN là tích điểm được. Điểm có thể đổi thành vé bốc thăm trong ứng dụng OP, có cơ hội trúng laptop gaming MSI, PS5, MyCard 10.000 điểm cùng nhiều quà tặng!<br />\r\n&rarr; Chi tiết sự kiện: <a href=\"https://My24.tw/j3ie5q\">https://My24.tw/j3ie5q</a></span></span></span></p>",
      },
      {
        id: "181",
        category: "12",
        imageUrl: "assets/img/apiupload/20261123/70546b03d5a411624.jpg",
        title: "Vấn Kiếm Trường Sinh – MMO tu tiên ngự kiếm 3D chính thức ra mắt hôm nay! Sự kiện quà lớn khai mở server đã bắt đầu",
        resume: "Mobile game tu tiên MMO 3D ngự kiếm không chiến Vấn Kiếm Trường Sinh, do LTGAMES GLOBAL (nhà phát hành của Nhất Niệm Tiêu Dao) phát hành và River Game ấn hành, chính thức mở server hôm nay (27/11), mở tải xuống trên hai nền tảng tại 6 khu vực lớn: Đài Loan, Hồng Kông, Ma Cao, Singapore, Malaysia, Hàn Quốc…",
        publishTime: "2025-11-27",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Mobile game tu tiên MMO 3D ngự kiếm không chiến Vấn Kiếm Trường Sinh, do LTGAMES GLOBAL – nhà phát hành của Nhất Niệm Tiêu Dao – phát hành và River Game ấn hành, chính thức mở server vào hôm nay (27/11), mở tải xuống trên hai nền tảng tại 6 khu vực lớn: Đài Loan, Hồng Kông, Ma Cao, Singapore, Malaysia và Hàn Quốc.<br />\r\nCùng lúc open beta mở nhiều sự kiện quà lớn, mời toàn thể đạo hữu lập tức bước vào thế giới tu tiên và bắt đầu hành trình chứng đạo của riêng mình.</span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/3402692979957f1bb.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Quà khai mở server được thực hiện trọn vẹn – 100 lượt quay, thời trang, quà tặng vàng nhận không ngừng</strong><br />\r\nVấn Kiếm Trường Sinh tung nhiều quà ra mắt giúp người chơi tu tiên không rào cản, lên cấp phá cảnh nhẹ nhàng. Người chơi mới ngay từ đầu đã có thể nhận lượng lớn tài nguyên phát triển; sự kiện điểm danh 7 ngày nhận 100 lượt quay, điểm danh 10 ngày nhận chí bảo, tiến độ tu tiên cất cánh ngay.</span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/7026692979abb7eff.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Cộng đồng chính thức còn tổ chức sự kiện「Tiên Bảng Tranh Phong」; tham gia là có cơ hội nhận bùa may mắn vàng 999 biểu tượng điềm lành, iPhone 17 Pro Max, tai nghe Sony cùng nhiều giải thưởng thực tế giá trị.</span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/7938692979c07204c.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Nền tảng nạp tiền chính thức cũng mở cửa đồng thời hôm nay, hoàn trả tối đa 5% và tặng thêm Tiên Ngọc. Nạp tích lũy còn có thêm phần thưởng giới hạn: thời trang giới hạn, kiểu tóc đổi màu riêng và bí bảo Chung Kết hiếm, giúp người chơi tiến xa hơn toàn diện cả ngoại hình lẫn lực chiến.</span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Ngự kiếm tự do khám phá qua các vùng – Lang thang khắp thế giới tu tiên 3D</strong></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/3214692979d895c80.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Game dùng công nghệ 3D toàn diện tái hiện sơn hải sáu vùng, di tích cổ tông và bí cảnh giữa mây, hỗ trợ ngự kiếm bay trên mọi địa hình; người chơi có thể xuyên qua các bí cảnh tu tiên, bay thẳng lên tầng mây mà không bị địa hình cản trở. Khác với các game tu tiên truyền thống, Vấn Kiếm Trường Sinh thiết kế hai chế độ ngang dọc chuyển đổi tự do: khi chiến đấu có thể dùng màn hình ngang để tăng cảm giác đắm chìm, khám phá hằng ngày thì thao tác nhẹ nhàng trên màn hình dọc.<br />\r\nTrận ngự kiếm chiến trăm người cùng màn đã bùng nổ từ hôm nay; các đạo hữu có thể gia nhập tông môn, cùng cưỡi thuyền chiến thử thách thượng cổ hung thú. Cả ba hệ Lôi, Hỏa, Kiếm đều chuyển đổi tự do theo nhân vật; nhiều kết hợp pháp bảo, pháp tướng, linh thú giúp mỗi người chơi xây dựng dòng phái tu tiên riêng.</span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>AI tu luyện vận hành toàn diện – Offline vẫn lên cấp ổn định</strong></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/6762692979f24d1c0.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Phiên bản open beta lần này bật tính năng AI tu luyện; dù online hay offline, nhân vật vẫn tiếp tục tích lũy tu vi và lực chiến.<br />\r\nPhù hợp với nhịp sống của người chơi hiện đại, chiến đấu, phụ bản, sưu tầm và nhiệm vụ hằng ngày đều có thể hoàn thành theo cách nhẹ nhàng hơn; chế độ thao tác một tay cùng nhịp treo máy tự điều chỉnh giúp người chơi giữ được tiến độ dù đang trên đường đi làm, trong giờ làm việc hay giữa các tiết học.</span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Phụ bản hoàn toàn mới, tự do giao dịch – Tu tiên và làm giàu hai việc đều không bỏ lỡ</strong></span></span><br />\r\n&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/242269297a0ce3baf.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Cùng lúc open beta mở nội dung phụ bản hoàn toàn mới; người chơi có thể cùng đồng đội đi sâu vào Tinh Hư Cổ Địa tìm báu vật, còn có cơ hội nhận rương vật phẩm hiếm màu vàng, màu đỏ.<br />\r\nGame tích hợp hệ thống giao dịch tự do: trang bị và vật tư quý hiếm có được từ lối chơi có thể tự do đăng bán, giúp người chơi bên cạnh tu hành còn kiếm được nguồn thu khả quan qua chợ. Người chơi thư giãn cũng vừa phiêu lưu vừa tích lũy tài nguyên, giữ được thăng bằng nhẹ nhàng giữa tu tiên và kinh doanh.</span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Vấn Kiếm Trường Sinh chính thức vận hành từ hôm nay; dù là người chơi yêu thích khám phá thế giới rộng lớn, thích đối chiến PVP, chuộng treo máy nuôi nhân vật hay theo đuổi hợp tác đồng đội, ai cũng có thể tìm được con đường của riêng mình trong thiên địa tu tiên này.<br />\r\nNgự kiếm phá mây, trường sinh khởi hành&mdash;&mdash;hôm nay hãy gia nhập Vấn Kiếm Trường Sinh, cùng vạn đạo hữu chứng minh đại đạo!</span></span></p>\r\n<p>&nbsp;</p>\r\n<hr />\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Fanpage chính thức: <a href=\"https://www.facebook.com/SwordImmortal.TW/\">https://www.facebook.com/SwordImmortal.TW/</a><br />\r\nLink tải bản iOS: <a href=\"https://apps.apple.com/app/6744726523\">https://apps.apple.com/app/6744726523</a><br />\r\nLink tải bản Android: <a href=\"https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn\">https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn</a></span></span></p>",
      },
      {
        id: "180",
        category: "12",
        imageUrl: "assets/img/apiupload/20251128/4721692978942b2d0.png",
        title: "Vấn Kiếm Trường Sinh – MMO tu tiên ngự kiếm 3D đếm ngược 7 ngày nữa ra mắt, mời bạn cùng đến thịnh thế tu tiên",
        resume: "Mobile game tu tiên MMO 3D ngự kiếm không chiến Vấn Kiếm Trường Sinh, do LTGAMES GLOBAL (nhà phát hành của Nhất Niệm Tiêu Dao) phát hành và River Game ấn hành, sẽ chính thức ra mắt ngày 27/11. Đăng ký trước đang mở.\r\n\r\n \r\n\r\n\r\n\r\n \r\n...",
        publishTime: "2025-11-21",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Mobile game tu tiên MMO 3D ngự kiếm không chiến Vấn Kiếm Trường Sinh, do LTGAMES GLOBAL – nhà phát hành của Nhất Niệm Tiêu Dao – phát hành và River Game ấn hành, sẽ chính thức ra mắt vào ngày 27/11. Đăng ký trước đang mở.</span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/8552692976fea20a3.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Vấn Kiếm Trường Sinh mới đây vinh dự lọt vào mục giới thiệu「Today」của App Store; với đồ họa 3D chất lượng cao và lối chơi ngự kiếm tự do, game nổi bật giữa đám đông và trở thành mobile game tu tiên được chú ý bậc nhất thời gian gần đây.</span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/5590692977152ffc2.jpg\" style=\"height:871px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><strong><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Thế giới tu tiên trên mây 3D chân thực – Ngự kiếm bay lượn, khám phá không ranh giới</span></span></strong></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/29566929772f960ec.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Vấn Kiếm Trường Sinh dùng engine 3D chất lượng cao dựng nên núi sông hùng vĩ và những bí cảnh giữa mây; người chơi có thể ngự kiếm bay, tung hoành chín tầng trời, trải nghiệm cuộc phiêu lưu tu tiên tự do không giới hạn thể lực.<br />\r\n&nbsp;Ba hệ nghề Lôi, Hỏa, Kiếm chuyển đổi tự do, kết hợp pháp tướng, linh thú và pháp bảo để xuất trận theo chiến thuật, hình ảnh chiến đấu mượt mà và kịch tính. Màn hình ngang dọc chuyển đổi tùy thích, ngắm cảnh hay giao tranh đều đắm chìm.</span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>AI treo máy tu luyện, cất cánh nhẹ nhàng – bận rộn vẫn bay vững</strong></span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/95466929777089326.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Vấn Kiếm Trường Sinh đưa vào hệ thống AI đánh thay và tu luyện offline; dù bận rộn hay rảnh rỗi, người chơi vẫn ổn định tích lũy tu vi và lực chiến. Game hỗ trợ thao tác một tay và chế độ đắm chìm màn hình ngang, giúp đạo hữu tu luyện, farm vàng, thử thách phụ bản với nhịp độ thoải mái nhất, nhẹ nhàng tận hưởng niềm vui tu tiên không áp lực.<br />\r\nSự kiện phụ bản hoàn toàn mới cho phép lập đội farm vàng, tìm báu vật mở rương, tự do đăng bán để đổi tài nguyên – tu tiên và làm giàu hai việc đều không bỏ lỡ.&nbsp;<br />\r\nNhân dịp ra mắt còn tặng nguồn tài nguyên tân thủ hậu hĩnh, đăng nhập 7 ngày liên tiếp là có thể nhận món quà lớn 100 lượt quay, người chơi mới cũng có thể bay lên ngay từ đầu.</span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Sáu vùng đất cùng màn khai chiến – Đấu trường liên máy chủ mở rộng toàn diện</strong></span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/3721692977c8c7698.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Sau khi ra mắt chính thức, game sẽ mở chiến trường liên máy chủ của sáu vùng: Đài Loan, Hồng Kông, Ma Cao, Singapore, Malaysia và Hàn Quốc. Không chiến trăm người sắp nổ ra toàn diện; đạo hữu có thể kết minh tông môn, cùng cưỡi thuyền chiến, tru sát thượng cổ hung thú, tranh giành vinh quang trong những trận đối đầu liên máy chủ thời gian thực.</span></span></p>\r\n<p><br />\r\n<span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Quyền lợi ra mắt mở khóa toàn diện – Quà lớn tặng liên tục ngay từ đầu</strong></span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/8780692977e15c3e9.png\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Trang đăng ký trước chính thức hiện đang mở, hoàn tất đăng ký là có thể nhận vô số vật phẩm ảo trong game. Tham gia sự kiện trên cộng đồng chính thức, bốc thăm trúng iPhone 17 Pro Max, PS5 và những phần quà thực tế giá trị! Tham gia đua bảng xếp hạng trong thời gian open beta còn có cơ hội nhận bùa may mắn vàng ròng.<br />\r\nNền tảng nạp tiền chính thức cũng sẽ mở đồng thời với open beta, hoàn trả tối đa 5% và tặng thêm Tiên Ngọc! Nạp tích lũy còn mở khóa thời trang giới hạn, kiểu tóc và bí bảo Chung Kết, nâng tầm toàn diện cả ngoại hình lẫn lực chiến!</span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><img alt=\"\" src=\"assets/img/apiupload/20251128/6256692977fc49713.jpg\" style=\"height:281px; width:500px\" /></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>Đếm ngược 7 ngày đã khởi động – mời bạn cùng đến thịnh thế tu tiên</strong><br />\r\nCòn đúng 7 ngày nữa là mở server chính thức; trong thời gian đếm ngược, phía chính thức sẽ tung nhiều video gameplay thực tế, dẫn đạo hữu ngắm trước bối cảnh thế giới và lối chơi.<br />\r\nĐạo hữu nào muốn ngay khi mở server đã bước lên đỉnh cao tiên giới, đừng quên hoàn tất đăng ký ngay và theo dõi fanpage cùng kênh chính thức.<br />\r\nNgày 27/11, cùng nhau chứng minh trường sinh!</span></span></p>\r\n<p>&nbsp;</p>\r\n<hr />\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Trang đăng ký trước: <a href=\"https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh\">https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh</a><br />\r\nFanpage chính thức: <a href=\"https://www.facebook.com/SwordImmortal.TW/\">https://www.facebook.com/SwordImmortal.TW/</a><br />\r\nLink đăng ký trước bản iOS: <a href=\"https://apps.apple.com/app/6744726523\">https://apps.apple.com/app/6744726523</a><br />\r\nLink đăng ký trước bản Android: <a href=\"https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn\">https://play.google.com/store/apps/details?id=com.wjcsasia.android&amp;referrer=utm_source%3Dgamer.com.tw%26utm_campaign%3Dgnn</a></span></span></p>",
      },
      {
        id: "178",
        category: "11",
        imageUrl: "assets/img/apiupload/20251118/6344691c1f8b7627e.png",
        title: "Tinh phách yêu thú",
        resume: "Tinh phách yêu thú",
        publishTime: "2025-11-18",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Thư gửi các đạo hữu:<br />\r\nKhi ở bí cảnh hoặc Vạn Yêu Thâm Uyên, nếu đánh bại yêu thú có thể đoạt phách được ghi trong《Tử Vi Phong Yêu Lục》, đạo hữu có thể dùng Phong Yêu Châu để đoạt phách.<br />\r\nMỗi lần đoạt phách sẽ thực hiện 3 lần phán định phong ấn:<br />\r\nThành công 0 lần: nhận được một ít tàn phách, không nhận độ thành thục đoạt phách của tinh phách đó.<br />\r\nThành công 1 lần: nhận được một số tàn phách và nhận độ thành thục đoạt phách của tinh phách đó.<br />\r\nThành công 2 lần: nhận được nhiều tàn phách hơn và nhận nhiều độ thành thục đoạt phách của tinh phách đó hơn.<br />\r\nThành công 3 lần: nhận trực tiếp tinh phách hoàn chỉnh.<br />\r\nKhi độ thành thục đoạt phách của một tinh phách đầy, lần đoạt phách tiếp theo sẽ chắc chắn thành công; lúc này nên dùng Phong Yêu Châu phẩm chất thấp để đoạt phách.</span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img alt=\"\" src=\"assets/img/apiupload/20251118/1705691c202bd53c1.png\" style=\"height:1113px; width:500px\" /></span></span></p>",
      },
      {
        id: "172",
        category: "11",
        imageUrl: "assets/img/apiupload/20251029/18466901cc08e13d8.png",
        title: "Thông báo hoàn trả cho người chơi tham gia thử nghiệm",
        resume: "Cảm ơn tất cả mọi người đã tham gia thử nghiệm Vấn Kiếm Trường Sinh.",
        publishTime: "2025-10-29",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Chào các đạo hữu!<br />\r\n&nbsp;<br />\r\nCảm ơn rất nhiều vì đã tham gia thử nghiệm Vấn Kiếm Trường Sinh. Đợt thử nghiệm lần này là thử nghiệm xóa dữ liệu có nạp tiền; sự tham gia của bạn trong đợt thử nghiệm này cùng số tiền đã nạp trong thời gian thử nghiệm sẽ được hoàn trả trên server open beta theo các quy tắc dưới đây, vui lòng đọc kỹ, xin cảm ơn!<br />\r\n&nbsp;<br />\r\nTổng quan phần thưởng<br />\r\n&middot; Tất cả đạo hữu từng tham gia thử nghiệm đều có thể nhận danh hiệu thượng phẩm giới hạn【Tái Vấn Trường Sinh】trên server open beta<br />\r\n&middot; Tất cả đạo hữu từng tham gia thử nghiệm và có số tiền nạp trong tài khoản trong thời gian thử nghiệm &gt; 0 đều có thể nhận danh hiệu cực phẩm giới hạn【Chuyển Thế Kim Tiên】cùng hoàn trả tiền nạp trên server open beta.<br />\r\n&nbsp;<br />\r\nQuy tắc tính hoàn trả tiền nạp<br />\r\n&middot; Tổng số tiền nạp của tất cả nhân vật qua các đợt thử nghiệm trong cùng một tài khoản sẽ được hoàn lại【Tiên Ngọc】trên server open beta theo tỷ lệ $0.99 : 6, đồng thời hoàn lại【Voucher】theo tỷ lệ từng bậc; voucher dùng để mua mọi hạng mục trả phí trong game (phần thập phân bị bỏ qua)<br />\r\n&bull; Phần số tiền nạp ≦ $150 sẽ được hoàn voucher theo tỷ lệ 1 : 1.5.<br />\r\n&bull; Phần $150 &lt; số tiền nạp ≦ $500 sẽ được hoàn voucher theo tỷ lệ 1 : 1.2.<br />\r\n&bull; Phần số tiền nạp &gt; $500 sẽ được hoàn voucher theo tỷ lệ 1 : 1.05.<br />\r\n<span style=\"color:#c0392b\"><span style=\"line-height:2\">&bull; Vì khi ra mắt chính thức chúng tôi sẽ giảm giá một số mặt hàng trong game của máy chủ tiếng Trung phồn thể, nên toàn bộ số tiền nạp của tất cả nhân vật của những đạo hữu tham gia thử nghiệm và có số tiền nạp lớn hơn 0 trong thời gian thử nghiệm sẽ được nhân với hệ số đền bù 1.07 để làm số tiền nạp cuối cùng. Nếu đạo hữu nạp $100 trong thời gian thử nghiệm, chúng tôi sẽ tính hoàn trả dựa trên số tiền $107.</span></span><br />\r\n&nbsp;<br />\r\n&middot; Ví dụ minh họa:<br />\r\nVí dụ 1: Đạo hữu A trong đợt thử nghiệm này dùng cùng một tài khoản tạo hai nhân vật, nhân vật một nạp $69.99, nhân vật hai nạp $99.99; <span style=\"color:#c0392b\">sau khi tính hệ số đền bù, tổng số tiền nạp là ($69.99+$99.99)*1.07=$181.88</span>.</span></span><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"> Nếu đạo hữu A tiếp tục dùng tài khoản đó chơi trên server open beta, sẽ được hoàn 1103 Tiên Ngọc【181.88/0.99*6=1103】và 26326 voucher【($150/0.99*99*1.5)+($31.88/0.99*99*1.2)=22500+3826=26326】.</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Cách nhận hoàn trả<br />\r\n&middot; Phần thưởng tham gia thử nghiệm nội bộ (danh hiệu thượng phẩm) sẽ được hệ thống tự động gửi qua thư đến nhân vật trên server open beta.<br />\r\n&middot; Hoàn trả tiền nạp thử nghiệm nội bộ (Tiên Ngọc, voucher, danh hiệu cực phẩm) sẽ được nhận qua giao diện sự kiện trong Trường Sinh Các sau khi nhân vật trên server open beta đạt giai đoạn Trúc Cơ, và chỉ có thể nhận cho 1 nhân vật server open beta thuộc cùng tài khoản với tài khoản thử nghiệm nội bộ, không thể nhận nhiều lần bởi nhiều nhân vật.<br />\r\n&middot; Một khi xác nhận nhận, nội dung trên sẽ không thể hủy, xin các đạo hữu xác nhận trước nhân vật nhận nhé~<br />\r\n&middot; Nên liên kết tài khoản Facebook, như vậy dù đạo hữu chơi bằng Android trong thời gian thử nghiệm nhưng muốn chơi iOS khi open beta, vẫn có thể giữ nguyên tài khoản SID để nhận hoàn trả nhé~<br />\r\n&nbsp;<br />\r\nLưu ý khác<br />\r\n&middot; Mọi khoản nạp trả phí, bao gồm mua voucher, Kim Khuyết Ngọc Diệp, nạp qua nền tảng nạp tiền… đều được tính vào số tiền nạp theo giá mua.<br />\r\n&middot; Voucher nhận được từ hoàn trả chỉ dùng để thanh toán toàn bộ hạng mục trả phí, không dùng để trừ một phần giá của một hạng mục. Ví dụ voucher trị giá $4.99 chỉ dùng để mua trực tiếp món hàng có giá nhỏ hơn hoặc bằng $4.99, không thể trừ món hàng $9.99 xuống còn $4.99.<br />\r\n&middot; Trước khi xác nhận nhận, vui lòng kiểm tra nội dung hoàn trả của bạn có bất thường không; nếu cần, hãy vào【Nhân vật - Cài đặt - Phản hồi vấn đề】để liên hệ bộ phận chăm sóc khách hàng kiểm chứng, chúng tôi sẽ hỗ trợ xử lý sớm nhất, tránh gây thiệt hại không đáng có.<br />\r\n&middot; Thời gian nhận thực tế và quy tắc nhận khi open beta chính thức vui lòng theo dõi thông báo sau.<br />\r\n&nbsp;<br />\r\nMong được cùng các đạo hữu bước lên đại đạo, cùng hướng tới trường sinh!<br />\r\n&nbsp;<br />\r\nVân Vĩ Chân Quân</span></span></p>",
      },
      {
        id: "157",
        category: "12",
        imageUrl: "assets/img/apiupload/20251014/690468ee3e95c4d53.png",
        title: "MMO 3D ngự kiếm không chiến đầu tiên trên thế giới Vấn Kiếm Trường Sinh mở đăng ký trước – nhanh tay săn quà tu tiên khủng",
        resume: "Mobile game tu tiên MMO 3D ngự kiếm không chiến đầu tiên trên thế giới Vấn Kiếm Trường Sinh, do LTGAMES GLOBAL (nhà phát hành của Nhất Niệm Tiêu Dao) phát hành và River Game ấn hành, chính thức mở đăng ký trước ngày 17/10 và ra mắt ngày 27/11.",
        publishTime: "2025-10-17",
        link: "",
        content: "<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Do LTGAMES GLOBAL – nhà phát hành của <a href=\"https://acg.gamer.com.tw/search.php?encode=utf8&amp;kw=%E4%B8%80%E5%BF%B5%E9%80%8D%E9%81%99\">Nhất Niệm Tiêu Dao</a> – phát hành, River Game ấn hành, mobile game tu tiên MMO 3D ngự kiếm không chiến đầu tiên trên thế giới Vấn Kiếm Trường Sinh chính thức mở đăng ký trước vào ngày 17/10 và ra mắt chính thức vào ngày 27/11.</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Người chơi hoàn tất đăng ký trước sẽ nhận được vô số vật phẩm trong game làm phần thưởng; tham gia các sự kiện trên cộng đồng chính thức còn có cơ hội trúng những phần quà thực tế giá trị như iPhone 17 Pro Max, PS5, tai nghe over-ear Sony…, giúp đạo hữu ngự kiếm tung hoành trên hành trình tu tiên và nắm lợi thế từ sớm.</span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img src=\"assets/img/apiupload/20251014/653068ee3eb55b9cf.jpg\" style=\"height:394px; width:700px\" /></span></span></p>\r\n<p style=\"text-align:center\">&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>■ Điểm nổi bật của game – đi nhanh hơn một bước trên con đường tu tiên!</strong></span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img src=\"assets/img/apiupload/20251014/724868ee3f3320631.jpg\" style=\"height:415px; width:1400px\" /></span></span></p>\r\n<p style=\"text-align:center\">&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">◆ Ngự kiếm không chiến, kiêm tu ba hệ nghề – 3D toàn cảnh, cảm giác vượt khỏi mặt đất phê hết nấc</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Vấn Kiếm Trường Sinh dùng engine 3D chất lượng cao dựng nên một thế giới tu tiên trên mây hùng vĩ; người chơi có thể ngự kiếm bay lên trời, tự do len lỏi giữa những bí cảnh trên mây, trải nghiệm những trận không chiến mà không hề bị giới hạn thể lực! Ba hệ nghề Lôi, Hỏa, Kiếm chuyển đổi tự do với chi phí bằng 0; kết hợp pháp tướng, linh thú và pháp bảo để xuất trận theo chiến thuật, diễn biến chiến đấu vô cùng đa dạng. Chế độ màn hình ngang dọc chuyển đổi tùy thích, dù là giao tranh kịch liệt hay ngắm cảnh đều đắm chìm, cảm nhận sự sảng khoái vượt khỏi mặt đất.</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">◆ Sáu vùng đất cùng màn khai chiến – Dự đoán liên máy chủ, khiêu chiến Hàn Quốc!</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Game hỗ trợ hai máy chủ tiếng Trung (Đài Loan, Hồng Kông, Ma Cao, Singapore, Malaysia) và tiếng Hàn cùng màn khai chiến, không chiến trăm người tái hiện chiến trường hùng tráng tầm tiểu thuyết! Đạo hữu có thể gia nhập tông môn, cùng cưỡi thuyền chiến hiệp lực tru sát kẻ địch, cũng có thể thử thách thượng cổ yêu thú, chiếm lấy linh vận của bí cảnh cùng các tài nguyên quý hiếm. Ngoài ra còn có lối chơi dự đoán chiến cục liên máy chủ với chi phí bằng 0, khẩu chiến cùng đối thủ Hàn Quốc, tái hiện chân thực sân khấu đối đầu máu lửa của thế giới tu tiên; dù là đơn đấu xưng vương hay đồng đội đoạt quán quân, đều có cơ hội bước lên đỉnh cao vinh quang của tiên giới.</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">◆ Treo máy tu luyện, lực chiến tăng vọt – Lập đội farm vàng, mở rương đã tay!</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Hệ thống AI đánh thay và treo máy offline tích hợp giúp giải phóng đôi tay bất cứ lúc đâu, tự động tích lũy tu vi, thu thập tài nguyên ổn định để nâng lực chiến. Người chơi có thể tùy thích chọn thao tác một tay nhẹ nhàng hoặc trải nghiệm đắm chìm trên màn hình ngang, mở ra hành trình tu luyện với nhịp độ thoải mái nhất.</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Đồng thời, sự kiện phụ bản mới hỗ trợ lập đội farm vàng và tự do đăng bán rương báu, không cần cày cuốc vẫn kiếm được đầy đủ kinh phí tu tiên, biến đời sống tu tiên thành thật sự nhẹ nhàng mà vẫn có thu nhập!</span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><strong>■ Tiết lộ toàn bộ quyền lợi đăng ký trước – quà khai mở server nhận hoài không ngừng!</strong></span></span></p>\r\n<p>&nbsp;</p>\r\n<p style=\"text-align:center\"><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\"><img src=\"assets/img/apiupload/20251014/810068ee3f586d7f5.jpg\" style=\"height:394px; width:700px\" /></span></span></p>\r\n<p style=\"text-align:center\">&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Trang đăng ký trước chính thức hiện đã mở; hoàn tất đăng ký là có thể nhận vô số vật phẩm ảo trong game, đạt các cột mốc còn được cộng thêm nhiều phần quà, đến lúc open beta tiếp tục tặng 100 lượt quay công pháp miễn phí cùng thời trang giới hạn và nhiều phần thưởng hậu hĩnh!</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Đồng thời, theo dõi cộng đồng chính thức và tham gia sự kiện còn có cơ hội trúng những phần quà thực tế giá trị như iPhone 17 Pro Max, PS5, tai nghe Sony…; sau khi open beta còn có thêm quà lưu niệm vàng ròng mang lại may mắn.</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Nền tảng nạp tiền chính thức cũng sẽ mở cửa đồng thời với open beta, hoàn trả tối đa 5% cùng tặng thêm Tiên Ngọc!</span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Thêm thông tin xin theo dõi fanpage chính thức hoặc tham gia kênh chính thức, giúp đạo hữu nâng cấp toàn diện quyền lợi, ngay từ đầu đã là thiên kiêu!</span></span></p>\r\n<p>&nbsp;</p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Trang đăng ký trước chính thức: <a href=\"https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh\">https://gameop.ltgamesglobal.com/wjcsasia/landing/act202510_zh</a></span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Facebook chính thức: <a href=\"https://www.facebook.com/SwordImmortal.TW/\">https://www.facebook.com/SwordImmortal.TW/</a></span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Discord chính thức: <a href=\"https://discord.gg/sWUEGpb6E4\">https://discord.gg/sWUEGpb6E4</a></span></span></p>\r\n<p><span style=\"font-size:16px\"><span style=\"font-family:Arial,Helvetica,sans-serif\">Cộng đồng LINE chính thức: <a href=\"https://line.me/ti/g2/yl88Kjew2PMGlBouKAw-nJ1dEG2NI7Ife1881A?utm_source=invitation&amp;utm_medium=link_copy&amp;utm_campaign=default\">https://line.me/ti/g2/yl88Kjew2PMGlBouKAw-nJ1dEG2NI7Ife1881A?utm_source=invitation&amp;utm_medium=link_copy&amp;utm_campaign=default</a></span></span></p>",
      },
    ],
  },
  // Các câu thông báo
  messages: {
    // Thông báo khi không gọi được API
    busy: "Hệ thống đang bận, vui lòng thử lại sau~",
    // Thông báo khi không tìm thấy tin
    notFound: "Không tìm thấy tin tức",
  },
};
