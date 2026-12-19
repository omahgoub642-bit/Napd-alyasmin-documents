const CLINIC_WHATSAPP = "966530590022";
let uploadedPhotoBase64 = "";
let currentLang = localStorage.getItem("nabd_lang") || "ar";

const UI_TEXT = {
    ar: {
        langBtn: "🌐 English",
        clinicName: "مجمع نبض الياسمين الطبي",
        clinicSub: "NABD ALYASMIN POLYCLINIC • حياة تنبض بالصحة والجمال",
        navHome: "الرئيسية",
        navDL: "1. فحص رخصة القيادة",
        navHC: "2. فحص الشهادة الصحية",
        navRes: "3. فحص الإقامة",

        homeTitle: "اختر نوع الفحص الطبي المطلوب",
        homeSub: "قم بتعبئة بياناتك في النموذج المطلوب وسيتم تجهيز التقرير الرسمي بصيغة PDF لإرساله مباشرة عبر الواتساب",
        cardDLTitle: "فحص رخصة القيادة",
        cardDLDesc: "إصدار جديد • تجديد • استبدال رخصة القيادة (نموذج المرور 1640)",
        cardHCTitle: "فحص الشهادة الصحية",
        cardHCDesc: "إصدار أو تجديد الشهادة الصحية للعاملين (تقرير طبي للشهادة الصحية 0023)",
        cardResTitle: "فحص الإقامة",
        cardResDesc: "فحص إصدار وتجديد الإقامة للعمالة الوافدة للمملكة (تقرير طبي 1580)",
        cardBtn: "الدخول للنموذج",

        dlFormTitle: "نموذج فحص رخصة القيادة (إصدار / تجديد / استبدال)",
        hcFormTitle: "نموذج فحص الشهادة الصحية (إصدار أو تجديد)",
        resFormTitle: "نموذج فحص الإقامة (إصدار وتجديد الإقامة)",

        secPhoto: "1. الصورة الشخصية",
        photoUploadMain: "اضغط هنا لرفع صورة شخصية أو التقاطها بالكاميرا",
        photoUploadSub: "ستوضع مباشرة في خانة الصورة الشخصية أعلى النموذج",

        dlSec2: "2. نوع الإجراء والرخصة",
        dlActionLbl: "نوع الإجراء",
        dlActionOpt0: "اختر نوع الإجراء...",
        dlActionOpt1: "إصدار",
        dlActionOpt2: "تجديد",
        dlActionOpt3: "استبدال",
        dlTypeLbl: "نوع الرخصة",
        dlTypeOpt0: "اختر نوع الرخصة...",
        dlTypeOpt1: "خاصة",
        dlTypeOpt2: "عمومي",
        dlTypeOpt3: "نقل خفيف",
        dlTypeOpt4: "نقل ثقيل",
        dlTypeOpt5: "دراجة آلية",
        dlTypeOpt6: "معدات ثقيلة",

        dlSec3: "3. البيانات الشخصية لمقدم الطلب",
        dlFullNameLbl: "الاسم الرباعي",
        dlFullNamePh: "الاسم الرباعي كاملاً",
        dlIdLbl: "رقم الحاسب (الهوية / الإقامة - 10 أرقام)",
        dlNatLbl: "الجنسية",
        dlNatPh: "مثال: سعودي / مصري",
        dlDobLbl: "تاريخ الميلاد",
        dlHomePhoneLbl: "هاتف المنزل / الجوال",
        dlProfLbl: "المهنة",
        dlProfPh: "المهنة",
        dlWorkPhoneLbl: "هاتف العمل",
        dlWorkPhonePh: "هاتف العمل (اختياري)",
        dlAddrLbl: "العنوان",
        dlAddrPh: "المدينة - الحي - الشارع",
        dlPoBoxLbl: "ص.ب",
        dlPoBoxPh: "صندوق البريد",
        dlPostalLbl: "الرمز البريدي",
        dlPostalPh: "الرمز البريدي",

        dlSec4: "4. بيانات الكفيل ومؤهل القيادة السابق (إن وجد)",
        dlSponsorNameLbl: "اسم الكفيل",
        dlSponsorNamePh: "اسم الكفيل أو جهة العمل",
        dlSponsorAddrLbl: "عنوان الكفيل",
        dlSponsorAddrPh: "عنوان الكفيل",
        dlSponsorHomeLbl: "هاتف المنزل (الكفيل)",
        dlSponsorHomePh: "هاتف الكفيل",
        dlSponsorWorkLbl: "هاتف العمل (الكفيل)",
        dlSponsorWorkPh: "هاتف عمل الكفيل",
        dlPrevLicLbl: "مؤهل القيادة السابق إن وجد",
        dlPrevLicPh: "نوع/رقم الرخصة السابقة",
        dlPrevDateLbl: "تاريخ الإصدار",
        dlPrevPlaceLbl: "مكان الإصدار",
        dlPrevPlacePh: "مكان إصدار الرخصة السابقة",
        dlSubmitBtn: "تعبئة نموذج رخصة القيادة (PDF) والإرسال للواتساب",

        medSec2: "2. البيانات الشخصية",
        medReqTypeLbl: "نوع الطلب",
        medReqOpt1: "إصدار جديد",
        medReqOpt2: "تجديد",
        medGenderLbl: "الجنس",
        medGenderOpt0: "اختر الجنس...",
        medGenderOpt1: "ذكر / Male",
        medGenderOpt2: "أنثى / Female",
        medNameLbl: "الاسم",
        medNamePh: "الاسم الكامل كما في الجواز",
        medNatLbl: "الجنسية",
        medNatPh: "مثال: مصري / هندي / فلبيني",
        medAgeLbl: "العمر",
        medAgePh: "مثال: 28",
        medPhoneLbl: "رقم الهاتف",

        medSec3: "3. بيانات الجواز والتأشيرة",
        medPassNoLbl: "رقم الجواز",
        medPassNoPh: "رقم الجواز",
        medPassDateLbl: "تاريخ الإصدار (الجواز)",
        medPassFromLbl: "مصدره (الجواز)",
        medPassFromPh: "جهة إصدار الجواز",
        medVisaNoLbl: "رقم التأشيرة",
        medVisaNoPh: "رقم التأشيرة أو الحدود",
        medVisaDateLbl: "تاريخ الإصدار (التأشيرة)",
        medVisaFromLbl: "مصدره (التأشيرة)",
        medVisaFromPh: "جهة إصدار التأشيرة",
        medBorderNoLbl: "رقم الحدود (يُرسل في ملخص الواتساب ولا يظهر في الـ PDF)",
        medBorderNoPh: "أدخل رقم الحدود",

        medSec4: "4. بيانات العمل والكفيل",
        medWorkTypeLbl: "نوع العمل",
        medWorkTypePh: "نوع العمل / المهنة",
        medPlaceWorkLbl: "مكان العمل",
        medPlaceWorkPh: "مكان العمل",
        medEmployerLbl: "اسم الكفيل",
        medEmployerPh: "اسم الكفيل أو المؤسسة",
        medIdNoLbl: "رقم بطاقة الأحوال / الإقامة",
        medAddressLbl: "عنوان الكفيل",
        medAddressPh: "المدينة - الحي",
        medSponsorIdLbl: "رقم الكفيل",
        medSponsorIdPh: "رقم الكفيل / رقم المنشأة",
        medSubmitBtn: "تعبئة النموذج (PDF) والإرسال للواتساب",

        generatingText: "جاري تعبئة النموذج وتجهيز ملف الـ PDF...",
        modalTitle: "✅ تم تجهيز التقرير بنجاح!",
        modalDesc: "تم تحميل ملف الـ PDF بالنموذج المعبأ على جهازك. اضغط الزر بالأسفل لفتح الواتساب وإرسال الملف.",
        modalWaBtn: "📲 إرسال التقرير عبر الواتساب الآن",
        modalEditBtn: "تعديل البيانات",
        pdfErrorAlert: "حدث خطأ أثناء إنشاء ملف الـ PDF، يرجى المحاولة مرة أخرى."
    },
    en: {
        langBtn: "🌐 العربية",
        clinicName: "NABD ALYASMIN POLYCLINIC",
        clinicSub: "مجمع نبض الياسمين الطبي • Life Pulsing with Health & Beauty",
        navHome: "Home",
        navDL: "1. Driving License",
        navHC: "2. Health Certificate",
        navRes: "3. Residency (Iqama)",

        homeTitle: "Select Required Medical Examination",
        homeSub: "Fill in your details in the selected form to generate the official PDF report and send it directly via WhatsApp",
        cardDLTitle: "Driving License Exam",
        cardDLDesc: "New Issuance • Renewal • Replacement of Driving License (Traffic Form 1640)",
        cardHCTitle: "Health Certificate Exam",
        cardHCDesc: "Issuance or Renewal of Baladiya Health Certificate for Workers (Form 0023)",
        cardResTitle: "Residency (Iqama) Exam",
        cardResDesc: "Medical Examination for Expatriate Residency Issuance & Renewal (Form 1580)",
        cardBtn: "Open Form",

        dlFormTitle: "Driving License Medical Form (Issuance / Renewal / Replacement)",
        hcFormTitle: "Health Certificate Medical Form (Issuance or Renewal)",
        resFormTitle: "Residency (Iqama) Medical Form (Issuance & Renewal)",

        secPhoto: "1. Personal Photo",
        photoUploadMain: "Click here to upload a personal photo or take one with camera",
        photoUploadSub: "It will be placed directly in the personal photo box at the top of the form",

        dlSec2: "2. Procedure & License Type",
        dlActionLbl: "Procedure Type",
        dlActionOpt0: "Select procedure type...",
        dlActionOpt1: "Issuance (إصدار)",
        dlActionOpt2: "Renewal (تجديد)",
        dlActionOpt3: "Replacement (استبدال)",
        dlTypeLbl: "License Type",
        dlTypeOpt0: "Select license type...",
        dlTypeOpt1: "Private (خاصة)",
        dlTypeOpt2: "Public (عمومي)",
        dlTypeOpt3: "Light Transport (نقل خفيف)",
        dlTypeOpt4: "Heavy Transport (نقل ثقيل)",
        dlTypeOpt5: "Motorcycle (دراجة آلية)",
        dlTypeOpt6: "Heavy Equipment (معدات ثقيلة)",

        dlSec3: "3. Applicant Personal Details",
        dlFullNameLbl: "Full Name",
        dlFullNamePh: "Enter your full name",
        dlIdLbl: "ID / Iqama Number (10 digits)",
        dlNatLbl: "Nationality",
        dlNatPh: "e.g. Saudi / Egyptian / Indian",
        dlDobLbl: "Date of Birth",
        dlHomePhoneLbl: "Home / Mobile Phone",
        dlProfLbl: "Profession / Occupation",
        dlProfPh: "Enter profession",
        dlWorkPhoneLbl: "Work Phone",
        dlWorkPhonePh: "Work phone (optional)",
        dlAddrLbl: "Address",
        dlAddrPh: "City - District - Street",
        dlPoBoxLbl: "P.O. Box",
        dlPoBoxPh: "P.O. Box",
        dlPostalLbl: "Postal Code",
        dlPostalPh: "Postal Code",

        dlSec4: "4. Sponsor Details & Previous Driving License (If Any)",
        dlSponsorNameLbl: "Sponsor Name",
        dlSponsorNamePh: "Sponsor or company name",
        dlSponsorAddrLbl: "Sponsor Address",
        dlSponsorAddrPh: "Sponsor address",
        dlSponsorHomeLbl: "Sponsor Home Phone",
        dlSponsorHomePh: "Sponsor phone",
        dlSponsorWorkLbl: "Sponsor Work Phone",
        dlSponsorWorkPh: "Sponsor work phone",
        dlPrevLicLbl: "Previous License (If Any)",
        dlPrevLicPh: "Previous license type/number",
        dlPrevDateLbl: "Issue Date",
        dlPrevPlaceLbl: "Place of Issue",
        dlPrevPlacePh: "Place of issue of previous license",
        dlSubmitBtn: "Generate Driving License PDF & Send via WhatsApp",

        medSec2: "2. Personal Information",
        medReqTypeLbl: "Request Type",
        medReqOpt1: "New Issuance (إصدار جديد)",
        medReqOpt2: "Renewal (تجديد)",
        medGenderLbl: "Gender",
        medGenderOpt0: "Select gender...",
        medGenderOpt1: "Male",
        medGenderOpt2: "Female",
        medNameLbl: "Full Name",
        medNamePh: "Full name as shown in passport",
        medNatLbl: "Nationality",
        medNatPh: "e.g. Egyptian / Indian / Filipino",
        medAgeLbl: "Age",
        medAgePh: "e.g. 28",
        medPhoneLbl: "Phone Number",

        medSec3: "3. Passport & Visa Details",
        medPassNoLbl: "Passport Number",
        medPassNoPh: "Enter passport number",
        medPassDateLbl: "Passport Issue Date",
        medPassFromLbl: "Passport Issued From",
        medPassFromPh: "Place of passport issue",
        medVisaNoLbl: "Visa Number",
        medVisaNoPh: "Enter visa or border number",
        medVisaDateLbl: "Visa Issue Date",
        medVisaFromLbl: "Visa Issued From",
        medVisaFromPh: "Place of visa issue",
        medBorderNoLbl: "Border Number (Included in WhatsApp summary, hidden from PDF)",
        medBorderNoPh: "Enter border number",

        medSec4: "4. Work & Sponsor Details",
        medWorkTypeLbl: "Work Type / Profession",
        medWorkTypePh: "Enter occupation / profession",
        medPlaceWorkLbl: "Place of Work",
        medPlaceWorkPh: "Enter workplace",
        medEmployerLbl: "Sponsor / Employer Name",
        medEmployerPh: "Sponsor or company name",
        medIdNoLbl: "National ID / Iqama Number",
        medAddressLbl: "Sponsor Address",
        medAddressPh: "City - District",
        medSponsorIdLbl: "Sponsor ID / Establishment No.",
        medSponsorIdPh: "Sponsor ID number",
        medSubmitBtn: "Generate PDF Report & Send via WhatsApp",

        generatingText: "Filling official form & preparing PDF...",
        modalTitle: "✅ Report Generated Successfully!",
        modalDesc: "The filled PDF file has been downloaded to your device. Click the button below to open WhatsApp and send the file.",
        modalWaBtn: "📲 Send Report via WhatsApp Now",
        modalEditBtn: "Edit Details",
        pdfErrorAlert: "An error occurred while generating the PDF. Please try again."
    }
};

function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    localStorage.setItem("nabd_lang", currentLang);

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";

    const dict = UI_TEXT[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
        const key = el.getAttribute("data-i18n-ph");
        if (dict[key]) {
            el.setAttribute("placeholder", dict[key]);
        }
    });
}

function toggleLanguage() {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
}

document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
        langBtn.addEventListener("click", toggleLanguage);
    }

    const photoInput = document.getElementById("photoInput");
    if (photoInput) {
        photoInput.addEventListener("change", function (e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (event) {
                uploadedPhotoBase64 = event.target.result;
                const preview = document.getElementById("photoPreview");
                if (preview) {
                    preview.src = uploadedPhotoBase64;
                    preview.style.display = "block";
                }
            };
            reader.readAsDataURL(file);
        });
    }
});

function waitForImages(container) {
    const imgs = Array.from(container.querySelectorAll("img"));
    return Promise.all(
        imgs.map((img) => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
            });
        })
    );
}

async function generateAndSendPDF({ clientName, reportTitle, whatsappSummaryLines, filePrefix }) {
    const btn = document.getElementById("submitBtn");
    const dict = UI_TEXT[currentLang];
    btn.disabled = true;
    btn.textContent = dict.generatingText;

    try {
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }
        const element = document.getElementById("pdf-template");
        await waitForImages(element);

        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
            windowWidth: 794,
            windowHeight: element.scrollHeight
        });

        const imgData = canvas.toDataURL("image/jpeg", 0.96);
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4"
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);

        const cleanName = (clientName || "Client")
            .trim()
            .replace(/[^\u0600-\u06FFa-zA-Z0-9\s_-]/g, "")
            .replace(/\s+/g, "_");
        pdf.save(`${filePrefix}_${cleanName}.pdf`);

        const waText = [
            `السلام عليكم مجمع نبض الياسمين الطبي،`,
            `مرفق ملف: *${reportTitle}*`,
            ...whatsappSummaryLines
        ].join("\n");

        const waUrl = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(waText)}`;
        document.getElementById("whatsappLink").href = waUrl;
        document.getElementById("successModal").style.display = "flex";
    } catch (err) {
        console.error(err);
        alert(dict.pdfErrorAlert);
    } finally {
        btn.disabled = false;
        const btnKey = btn.getAttribute("data-i18n");
        btn.textContent = UI_TEXT[currentLang][btnKey] || btn.textContent;
    }
}
const SHEET_VERIFY_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzWxiQNs5J-v6eq_UPrArDpK5V4MyHbzBWAkfGggI3k-4Xgj86tsszRCTDG6qaNb53g/exec";
const SESSION_MAX_AGE_MS = 45 * 60 * 1000; // 45 دقيقة
const SESSION_UNLOCKED_UNTIL_KEY = "nabd_sheet_a34_unlocked_until_v1";
let sessionExpiryTimerId = null;

function clearSessionUnlock() {
    sessionStorage.removeItem(SESSION_UNLOCKED_UNTIL_KEY);
    if (sessionExpiryTimerId) {
        clearTimeout(sessionExpiryTimerId);
        sessionExpiryTimerId = null;
    }
}

function getRemainingSessionMs() {
    const raw = sessionStorage.getItem(SESSION_UNLOCKED_UNTIL_KEY);
    if (!raw) return 0;
    const expiresAt = Number(raw);
    if (!Number.isFinite(expiresAt) || expiresAt <= 0) return 0;
    return expiresAt - Date.now();
}

async function verifyCodeFromSheet(enteredCode) {
    const cleanCode = String(enteredCode || "").trim();
    const endpoint = String(SHEET_VERIFY_WEB_APP_URL || "").trim();
    if (!cleanCode || !endpoint) return { ok: false, offlineError: !endpoint };

    try {
        const url = `${endpoint}?code=${encodeURIComponent(cleanCode)}&_t=${Date.now()}`;
        const res = await fetch(url, { method: "GET", cache: "no-store" });
        if (!res.ok) return { ok: false, offlineError: true };
        const data = await res.json();
        return { ok: Boolean(data && data.valid === true), offlineError: false };
    } catch (err) {
        console.error(err);
        return { ok: false, offlineError: true };
    }
}

function showLockOverlay() {
    if (document.getElementById("accessGateOverlay")) return;
    document.body.style.overflow = "hidden";

    const overlay = document.createElement("div");
    overlay.id = "accessGateOverlay";
    overlay.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;";
    overlay.innerHTML = `
        <div style="background:#fff;color:#0f172a;width:100%;max-width:390px;border-radius:16px;padding:24px;text-align:center;">
            <h2 style="margin-bottom:8px;color:#0b554e;">رمز الدخول</h2>
            <p style="margin-bottom:14px;font-size:14px;color:#475569;">أدخل كلمة السر (مدة الجلسة 45 دقيقة)</p>
            <form id="accessGateForm" autocomplete="off">
                <input id="accessCodeInput" type="password" required style="width:100%;padding:12px;font-size:18px;text-align:center;border:2px solid #cbd5e1;border-radius:10px;margin-bottom:12px;">
                <button id="accessSubmitBtn" type="submit" style="width:100%;padding:12px;background:#0b554e;color:#fff;border:none;border-radius:10px;font-weight:800;cursor:pointer;">دخول</button>
                <div id="accessErrorMsg" style="color:#dc2626;font-size:13px;font-weight:700;margin-top:10px;min-height:18px;"></div>
            </form>
        </div>
    `;

    document.body.prepend(overlay);

    const form = document.getElementById("accessGateForm");
    const input = document.getElementById("accessCodeInput");
    const btn = document.getElementById("accessSubmitBtn");
    const errEl = document.getElementById("accessErrorMsg");

    setTimeout(() => input && input.focus(), 50);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const entered = (input.value || "").trim();
        if (!entered) return;

        btn.disabled = true;
        errEl.textContent = "";

        const result = await verifyCodeFromSheet(entered);
        btn.disabled = false;

        if (result.ok) {
            const expiresAt = Date.now() + SESSION_MAX_AGE_MS;
            sessionStorage.setItem(SESSION_UNLOCKED_UNTIL_KEY, String(expiresAt));
            overlay.remove();
            document.body.style.overflow = "";
            scheduleSessionExpiry(SESSION_MAX_AGE_MS);
        } else if (result.offlineError) {
            errEl.textContent = "تعذر الاتصال بالشيت، تأكد من الرابط.";
        } else {
            errEl.textContent = "كلمة السر غير صحيحة.";
            input.value = "";
            input.focus();
        }
    });
}

function scheduleSessionExpiry(remainingMs) {
    if (sessionExpiryTimerId) {
        clearTimeout(sessionExpiryTimerId);
        sessionExpiryTimerId = null;
    }
    if (remainingMs <= 0) {
        clearSessionUnlock();
        showLockOverlay();
        return;
    }
    sessionExpiryTimerId = setTimeout(() => {
        clearSessionUnlock();
        showLockOverlay();
    }, remainingMs);
}

function renderAccessGateIfNeeded() {
    const remaining = getRemainingSessionMs();
    if (remaining > 0) {
        document.body.style.overflow = "";
        scheduleSessionExpiry(remaining);
        return;
    }
    clearSessionUnlock();
    showLockOverlay();
}

document.addEventListener("DOMContentLoaded", () => {
    renderAccessGateIfNeeded();
});
