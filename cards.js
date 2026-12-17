/**
 * ============================================================
 *  cards.js — Dữ liệu các card vay
 * ============================================================
 *  Chỉ cần sửa file này để cập nhật nội dung, link, ảnh card.
 *  Không cần chỉnh sửa index.html hay style.css.
 *
 *  Mỗi card có các trường:
 *    order  : Số thứ tự hiển thị (nhỏ hơn = lên trên)
 *    title  : Tên app hiển thị
 *    link   : Đường link khi bấm vào card
 *    image  : Đường dẫn ảnh icon (trong thư mục ./img/)
 *    badge  : Nhãn HOT (để "" nếu không muốn hiện)
 *    subs   : Mảng các dòng mô tả (có thể dùng emoji ở đầu)
 *
 *  Thứ tự hiển thị được xác định bởi trường ORDER (tăng dần).
 * ============================================================
 */

const CARDS = [
    {
        order: 6,
        title: "Creditnice",
        // link: "https://go.dinos.click/click?a=75547&o=990",
        link: "https://tracking.mobivision.vn/click?a=1345&o=101",
        image: "./img/creditnice.png",
        badge: "",
        subs: [
            "✅ VỪA HIỀN, DUYỆT NHANH",
            "💰 Hạn mức: 800 - 10 triệu",
            "📅 Kỳ hạn: Linh hoạt.",
            "🎁 Lãi suất: 0% lần đầu.",
            "🧑 Tuổi 18 - 60.",
            "⚡ Duyệt sau 15 phút.",
            "📝 Điền thông tin là xong.",
            "🆗 HỖ TRỢ NỢ XẤU.",
        ]
    },
    {
        order: 2,
        title: "Finpug (APP MỚI CHẠY KPI NÊN RẤT DỄ DUYỆT)",
        //Link dinos
        // link: "https://ads.clickbuy.asia/click?a=75547&o=1257",
        // Link adpvn
        link: "https://tracking.mobivision.vn/click?a=1345&o=755",
        image: "./img/finpug.png",
        badge: "🔥SIÊU HOT",
        subs: [
            "✅ APP trung gian (RẤT HIỀN)",
            "💰 Hạn mức: 250K - 20 triệu",
            "📅 Kỳ hạn: Linh hoạt.",
            "🎁 Lãi suất: 0% lần đầu.",
            "🧑 Tuổi 18 - 60.",
            "⚡ Auto duyệt sau 15 - 30 phút.",
            "📝 Điền thông tin là xong.",
            "🆗 HỖ TRỢ NỢ XẤU.",
        ]
    },
    {
        order: 7,
        title: "Crezu",
        // link: "https://go.dinos.click/click?a=75547&o=125",
        link: "https://tracking.mobivision.vn/click?a=1345&o=65",
        image: "./img/crezu.png",
        badge: "",
        subs: [
            "🔰 App trung gian uy tín",
            "💡 Chọn đơn vị vay gợi ý giúp tăng khả năng duyệt hơn đki trực tiếp.",
            "🪪 Chỉ cần CCCD là có thể vay.",
            "🧑 Tuổi: 18 - 60.",
            "⚡ Duyệt ngay sau 5 phút.",
            "🆗 HỖ TRỢ NỢ XẤU."
        ]
    },
    // {
    //     order: 10,
    //     title: "Jeff App",
    //     link: "https://go.dinos.click/click?a=75547&o=161",
    //     image: "./img/jeff.png",
    //     badge: "",
    //     subs: [
    //         "🏆 ƯU TIÊN HÀNG ĐẦU - Chỉ cần CCCD",
    //         "🔰 App trung gian uy tín nhất hiện nay.",
    //         "💸 Lãi suất khoản vay đầu tiên thấp.",
    //         "🆗 Tuổi 22 trở lên, nhận nợ xấu.",
    //         "⚡ Duyệt sau 5 phút, tỉ lệ 99%."
    //     ]
    // },
    {
        order: 1,
        title: "Vaymeo (TỶ LỆ DUYỆT CAO NHẤT)",
        // Link dinos
        // link: "https://go.dinos.click/click?a=75547&o=1185",
        // Link adpvn
        link: "https://tracking.mobivision.vn/click?a=1345&o=567",
        image: "./img/vaymeo.png",
        badge: "🔥SIÊU HOT",
        subs: [
            "💰 Hạn mức: 1 - 10 triệu.",
            "📅 Kỳ hạn: 91 - 180 ngày.",
            "📊 Lãi suất từ 0,01%.",
            "🧑 Tuổi 22 - 60.",
            "⚡ Duyệt sau 10 phút đăng ký.",
            "🆗 CÂN MỌI THỂ LOẠI NỢ XẤU.",
        ]
    },
    {
        order: 4,
        title: "LetoCredit (CHỈ CẦN ĐIỀN THÔNG TIN RỒI CHỜ NHẬN TIỀN)",
        // link: "https://go.clickbuy.asia/click?a=75547&o=1435",
        link: "https://tracking.mobivision.vn/click?a=1345&o=843",
        image: "./img/letocredit.png",
        badge: "🔥HOT",
        subs: [
            "💸 Giải ngân nhanh chóng.",
            "💰 Vay đầu tiên lên tới 5 triệu.",
            "🪪 Chỉ cần CCCD là có thể vay.",
            "🧑 Tuổi 18 - 60.",
            "⚡ Duyệt ngay sau 15 phút.",
            "🆗 HỖ TRỢ NỢ XẤU.",
        ]
    },
    // {
    //     order: 4,
    //     title: "Moneyveo (TỶ LỆ DUYỆT CAO)",
    //     //Link dinos
    //     link: "https://go.dinos.click/click?a=75547&o=663",
    //     // Link adpvn
    //     // link: "https://adpvn.co/s/N2vBr",
    //     image: "./img/moneyveo.png",
    //     badge: "🔥SIÊU HOT",
    //     subs: [
    //         "🎁 Lãi suất 0% khoản vay đầu.",
    //         "⚡ Vay đầu tiên 5 - 10 triệu trong 5 phút.",
    //         "🪪 Chỉ cần CCCD là có thể vay.",
    //         "🧑 Tuổi 18 - 60.",
    //         "🆕 App mới dễ duyệt ae nên thử.",
    //         "🆗 HỖ TRỢ NỢ XẤU."
    //     ]
    // },
    // {
    //     order: 3,
    //     title: "VAYVND (TỈ LỆ DUYỆT CAO)",
    //     // Link dinos (v1)
    //     link: "https://go.dinos.click/click?a=75547&o=927",
    //     // Link adpvn (v2)
    //     // link: "https://adpvn.co/s/Vw19Y",
    //     image: "./img/vayvnd.png",
    //     badge: "🔥HOT",
    //     subs: [
    //         "💸 Giải ngân luôn, khỏi phải đợi.",
    //         "🎁 Lãi suất 0% khoản vay đầu.",
    //         "💰 Vay đầu tiên 1 - 10 triệu.",
    //         "🪪 Chỉ cần CCCD là có thể vay.",
    //         "🧑 Tuổi 22 - 60.",
    //         "⚡ Duyệt sau 5 phút, tỉ lệ 99%.",
    //         "🆗 HỖ TRỢ NỢ XẤU.",
    //     ]
    // },
    // {
    //     order: 8,
    //     title: "TINVAY (APP HOT TỶ LỆ DUYỆT CAO)",
    //     link: "https://shorten.asia/HAnPhX3g",
    //     image: "./img/tinvay1.png",
    //     badge: "",
    //     subs: [
    //         "✅ ƯU TIÊN (APP MỚI DUYỆT NHANH).",
    //         "💰 Vay đầu tiên 1 - 25 triệu.",
    //         "🧑 Tuổi 18 - 60.",
    //         "🆗 Hỗ trợ nợ xấu.",
    //         "⚡ Tỉ lệ duyệt 99%."
    //     ]
    // },
    {
        order: 2,
        title: "MoneyCat (TỶ LỆ DUYỆT CAO)",
        // link: "https://go.dinos.click/click?a=75547&o=762",
        link: "https://tracking.mobivision.vn/click?a=1345&o=719",
        image: "./img/moneycat.png",
        badge: "🔥SIÊU HOT",
        subs: [
            "💰 Vay đầu tiên 500K - 10 triệu.",
            "🪪 Chỉ cần CCCD là có thể vay.",
            "🧑 Tuổi 22 - 60.",
            "⚡ Tỉ lệ duyệt 99%.",
            "🆗 HỖ TRỢ NỢ XẤU.",
        ]
    },
    {
        order: 9,
        title: "Dong247 (NGƯỜI MỚI XÉT DUYỆT NHANH)",
        // link: "https://go.dinos.click/click?a=75547&o=302",
        link: "https://tracking.mobivision.vn/click?a=1345&o=577",
        image: "./img/dong247.png",
        badge: "",
        subs: [
            "💰 Vay đầu 5 triệu.",
            "🪪 Chỉ cần CCCD là có thể vay.",
            "🧑 Tuổi 20 - 60.",
            "⚡ Tỉ lệ duyệt 99%.",
            "🆗 HỖ TRỢ NỢ XẤU.",
        ]
    },
    // {
    //     order: 10,
    //     title: "VAYXANH",
    //     link: "https://go.clickbuy.asia/click?a=75547&o=1454",
    //     image: "./img/vayxanh.png",
    //     badge: "",
    //     subs: [
    //         "✅ ƯU TIÊN (APP MỚI DUYỆT NHANH).",
    //         "💰 Vay đầu tiên 500K - 15 triệu.",
    //         "🪪 Chỉ cần CCCD là có thể vay.",
    //         "🧑 Tuổi 18 - 65.",
    //         "⚡ Tỉ lệ duyệt 99%.",
    //         "🆗 HỖ TRỢ NỢ XẤU.",
    //     ]
    // },
];

// ============================================================
//  Dữ liệu thẻ tín dụng & vay công ty tài chính
//  Thêm app mới vào đây theo cùng cấu trúc như CARDS
// ============================================================
// const CREDIT_CARDS = [
//     // {
//     //     order: 1,
//     //     title: "THẺ TÍN DỤNG VPBANK",
//     //     link: "https://go.clickbuy.asia/click?a=75547&o=1174",
//     //     image: "./img/vpbank.png",
//     //     badge: "🔥 HOT",
//     //     subs: [
//     //         "🎁 Lãi suất lần đầu 0%.",
//     //         "💰 Hạn mức lên đến 100 triệu.",
//     //         "🧑 Tuổi 22 - 60.",
//     //         "🪪 Chỉ cần CCCD + Selfie là xong.",
//     //         "⚡ Tỷ lệ duyệt 85%.",
//     //         "🆗 KHÔNG HỖ TRỢ NỢ XẤU.",
//     //     ]
//     // },
//     {
//         order: 1,
//         title: "FE Credit",
//         link: "https://shorten.asia/jsNWgj1H",
//         image: "./img/fe-credit.jpg",
//         badge: "🔥 HOT",
//         subs: [
//             "✅ ƯU TIÊN khách hàng cũ sẽ được giải ngân cao hơn.",
//             "💰 Có thu nhập trên 4M/tháng.",
//             "💰 Khoản vay từ 10 - 70 triệu.",
//             "📅 Kỳ hạn: 6 - 36 tháng",
//             "🧑 Tuổi từ 20 trở lên",
//             "📞 Chú ý nghe điện thoại.",
//             "❌ KHÔNG HỖ TRỢ NỢ XẤU.",
//         ]
//     },
//     {
//         order: 2,
//         title: "VAY TÍN CHẤP SFinance ",
//         link: "https://go.clickbuy.asia/click?a=75547&o=1313",
//         image: "./img/sfinance.png",
//         badge: "🔥 HOT",
//         subs: [
//             "🎁 Lãi suất từ 1.37%/tháng.",
//             "💰 Hạn mức 10 - 100 triệu.",
//             "🧑 Tuổi 20 - 59.",
//             "⚡ Tỷ lệ duyệt 90% (duyệt trong ngày).",
//             "❌ KHÔNG HỖ TRỢ NỢ XẤU.",
//         ]
//     },
//     // {
//     //     order: 3,
//     //     title: "VAYXANH",
//     //     link: "https://go.clickbuy.asia/click?a=75547&o=1454",
//     //     image: "./img/vayxanh.png",
//     //     badge: "",
//     //     subs: [
//     //         "✅ ƯU TIÊN (APP MỚI DUYỆT NHANH).",
//     //         "💰 Vay đầu tiên 500K - 15 triệu.",
//     //         "🪪 Chỉ cần CCCD là có thể vay.",
//     //         "🧑 Tuổi 18 - 65.",
//     //         "⚡ Tỉ lệ duyệt 99%."
//     //     ]
//     // },
// ];

// ============================================================
//  Render thẻ tín dụng — KHÔNG CẦN CHỈNH SỬA PHẦN DƯỚI
// ============================================================
(function renderCreditCards() {
    const list = document.getElementById('credit-list');
    if (!list) return;

    const chevronSVG = `<svg class="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    list.innerHTML = [...CREDIT_CARDS].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map(card => {
        const isSuperHot = card.badge && card.badge.includes('SIÊU HOT');
        const badgeClass = isSuperHot ? 'badge-super-hot' : 'badge-hot';
        const cardClass = isSuperHot ? 'card card--super-hot' : 'card';
        const badge = card.badge
            ? `<span class="${badgeClass}">${card.badge}</span>`
            : '';
        const subs = card.subs
            .map(s => `<span class="card-sub">${s}</span>`)
            .join('\n                    ');
        return `
            <a class="${cardClass}" href="${card.link}" target="_blank" rel="noopener">
                ${badge}
                <span class="thumb"><img src="${card.image}" alt="${card.title}"></span>
                <span class="card-title">${card.title}
                    ${subs}
                </span>
                ${chevronSVG}
            </a>`;
    }).join('\n');
})();

(function renderCards() {
    const list = document.getElementById('card-list');
    if (!list) return;

    const chevronSVG = `<svg class="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    list.innerHTML = [...CARDS].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map(card => {
        const isSuperHot = card.badge && card.badge.includes('SIÊU HOT');
        const badgeClass = isSuperHot ? 'badge-super-hot' : 'badge-hot';
        const cardClass = isSuperHot ? 'card card--super-hot' : 'card';
        const badge = card.badge
            ? `<span class="${badgeClass}">${card.badge}</span>`
            : '';
        const subs = card.subs
            .map(s => `<span class="card-sub">${s}</span>`)
            .join('\n                    ');
        return `
            <a class="${cardClass}" href="${card.link}" target="_blank" rel="noopener">
                ${badge}
                <span class="thumb"><img src="${card.image}" alt="${card.title}"></span>
                <span class="card-title">${card.title}
                    ${subs}
                </span>
                ${chevronSVG}
            </a>`;
    }).join('\n');
})();
