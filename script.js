/******************************
 * 1) سعر المنتج
 ******************************/
const PRODUCT_PRICE = 2500;

/******************************
 * 2) ولايات + سعر التوصيل
 ******************************/
const wilayas = [
  { id: "01", name: "أدرار", delivery: 1200 },
  { id: "02", name: "الشلف", delivery: 600 },
  { id: "03", name: "الأغواط", delivery: 800 },
  { id: "04", name: "أم البواقي", delivery: 600 },
  { id: "05", name: "باتنة", delivery: 600 },
  { id: "06", name: "بجاية", delivery: 600 },
  { id: "07", name: "بسكرة", delivery: 700 },
  { id: "08", name: "بشار", delivery: 1200 },
  { id: "09", name: "البليدة", delivery: 450 },
  { id: "10", name: "البويرة", delivery: 500 },
  { id: "11", name: "تمنراست", delivery: 1500 },
  { id: "12", name: "تبسة", delivery: 600 },
  { id: "13", name: "تلمسان", delivery: 600 },
  { id: "14", name: "تيارت", delivery: 600 },
  { id: "15", name: "تيزي وزو", delivery: 500 },
  { id: "16", name: "الجزائر", delivery: 400 },
  { id: "17", name: "الجلفة", delivery: 700 },
  { id: "18", name: "جيجل", delivery: 600 },
  { id: "19", name: "سطيف", delivery: 600 },
  { id: "20", name: "سعيدة", delivery: 700 },
  { id: "21", name: "سكيكدة", delivery: 600 },
  { id: "22", name: "سيدي بلعباس", delivery: 600 },
  { id: "23", name: "عنابة", delivery: 600 },
  { id: "24", name: "قالمة", delivery: 600 },
  { id: "25", name: "قسنطينة", delivery: 600 },
  { id: "26", name: "المدية", delivery: 500 },
  { id: "27", name: "مستغانم", delivery: 600 },
  { id: "28", name: "المسيلة", delivery: 600 },
  { id: "29", name: "معسكر", delivery: 600 },
  { id: "30", name: "ورقلة", delivery: 900 },
  { id: "31", name: "وهران", delivery: 600 },
  { id: "32", name: "البيض", delivery: 900 },
  { id: "33", name: "إليزي", delivery: 1500 },
  { id: "34", name: "برج بوعريريج", delivery: 600 },
  { id: "35", name: "بومرداس", delivery: 450 },
  { id: "36", name: "الطارف", delivery: 600 },
  { id: "37", name: "تندوف", delivery: 1500 },
  { id: "38", name: "تيسمسيلت", delivery: 600 },
  { id: "39", name: "الوادي", delivery: 800 },
  { id: "40", name: "خنشلة", delivery: 600 },
  { id: "41", name: "سوق أهراس", delivery: 600 },
  { id: "42", name: "تيبازة", delivery: 450 },
  { id: "43", name: "ميلة", delivery: 600 },
  { id: "44", name: "عين الدفلى", delivery: 600 },
  { id: "45", name: "النعامة", delivery: 900 },
  { id: "46", name: "عين تموشنت", delivery: 600 },
  { id: "47", name: "غرداية", delivery: 900 },
  { id: "48", name: "غليزان", delivery: 600 },
  { id: "49", name: "تيميمون", delivery: 1200 },
  { id: "50", name: "برج باجي مختار", delivery: 1500 },
  { id: "51", name: "أولاد جلال", delivery: 700 },
  { id: "52", name: "بني عباس", delivery: 1200 },
  { id: "53", name: "عين صالح", delivery: 1500 },
  { id: "54", name: "عين قزام", delivery: 1500 },
  { id: "55", name: "تقرت", delivery: 800 },
  { id: "56", name: "جانت", delivery: 1500 },
  { id: "57", name: "المغير", delivery: 700 },
  { id: "58", name: "المنيعة", delivery: 900 }
];

/******************************
 * 3) عناصر الصفحة
 ******************************/
const wilayaSelect = document.getElementById("wilaya");
const qtyInput = document.getElementById("qty");
const deliveryEl = document.getElementById("deliveryPrice");
const totalEl = document.getElementById("totalPrice");

/******************************
 * 4) تعبئة الولايات
 ******************************/
wilayas.forEach(w => {
  const option = document.createElement("option");
  option.value = w.id;
  option.textContent = `${w.id} - ${w.name}`;
  wilayaSelect.appendChild(option);
});

/******************************
 * 5) حساب السعر
 ******************************/
function calculateTotal() {
  const qty = parseInt(qtyInput.value) || 1;
  const selected = wilayas.find(w => w.id === wilayaSelect.value);
  const delivery = selected ? selected.delivery : 0;

  deliveryEl.innerText = delivery;
  totalEl.innerText = (PRODUCT_PRICE * qty) + delivery;
}

/******************************
 * 6) تغيير الكمية
 ******************************/
function changeQty(val) {
  let q = parseInt(qtyInput.value) || 1;
  if (q + val >= 1) {
    qtyInput.value = q + val;
    calculateTotal();
  }
}

wilayaSelect.addEventListener("change", calculateTotal);
qtyInput.addEventListener("change", calculateTotal);

/******************************
 * 7) إرسال الطلب
 ******************************/
const form = document.getElementById("orderForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const selected = wilayas.find(w => w.id === wilayaSelect.value);
  const delivery = selected ? selected.delivery : 0;
  const qty = parseInt(qtyInput.value) || 1;
  const total = (PRODUCT_PRICE * qty) + delivery;

  const data = {
    name: form.name.value,
    phone: form.phone.value,
    wilaya: selected ? selected.name : "",
    address: form.address.value,
    quantity: qty,
    delivery: delivery,
    total: total
  };

  fetch("https://script.google.com/macros/s/AKfycbykrg4BRLH9Y-s_hJtWjat84uWVnA1p6oOFD3DJ30522gJtHh42JCj5PBDLJnN8JT2KFA/exec", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(() => {
    message.innerText = "✅ تم إرسال طلبك بنجاح";
    form.reset();
    calculateTotal();
  })
  .catch(() => {
    message.innerText = "❌ حدث خطأ، حاول مجددًا";
  });
});
