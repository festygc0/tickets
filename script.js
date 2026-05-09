(function () {
  // ========== IMAGES LOCALES (galerie) ==========
  // Remplacez ces noms par vos propres fichiers dans le dossier "images/"
  var imageUrls = [
    "image3.jpeg",
    "image4.jpeg",
    "image5.jpeg",
    "image6.jepg"
  ];
  
  var track = document.getElementById('scrollTrack');
  var REPEAT = 4;
  var all = [];
  for (var r = 0; r < REPEAT; r++) {
    imageUrls.forEach(function(u){ all.push(u); });
  }
  all.forEach(function(url){
    var item = document.createElement('div');
    item.className = 'scroll-item';
    var img = document.createElement('img');
    img.src = url;
    img.alt = 'FESTY GC';
    img.loading = 'lazy';
    img.draggable = false;
    item.appendChild(img);
    track.appendChild(item);
  });
  
  var container = document.getElementById('scrollContainer');
  container.addEventListener('mousedown', function(){ container.classList.add('paused'); });
  container.addEventListener('touchstart', function(){ container.classList.add('paused'); });
  document.addEventListener('mouseup', function(){ container.classList.remove('paused'); });
  document.addEventListener('touchend', function(){ container.classList.remove('paused'); });
  
  /* ========== CHATBOT ========== */
  var keywords = {
    "télécharger": "Contactez le service support : festygc24@gmail.com",
    "ticket": "Contactez le service support : festygc24@gmail.com",
    "mail": "Contactez le service support : festygc24@gmail.com",
    "email": "Contactez le service support : festygc24@gmail.com",
    "reçois": "Contactez le service support : festygc24@gmail.com",
    "paiement": "Contactez le service support : festygc24@gmail.com",
    "refusé": "Contactez le service support : festygc24@gmail.com",
    "payer": "Contactez le service support : festygc24@gmail.com",
    "comment": "L'événement se déroule le 23 Mai 2026 au Restaurant Le Modon à Lokossa (19h00). Au programme : Talk-show, Concours d'éloquence, DJ & Buffet gratuit ! Contact : festygc24@gmail.com",
    "quand": "L'événement a lieu le 23 Mai 2026 à partir de 19h00 !",
    "où": "L'événement se tient au Restaurant Le Modon à Lokossa.",
    "prix": "Le prix d'entrée est de 3000 FCFA.",
    "heure": "Début à 19h00 jusqu'à 03h00 du matin !"
  };
  
  function getBotResponse(msg) {
    var lower = msg.toLowerCase();
    for (var key in keywords) {
      if (lower.indexOf(key) !== -1) return keywords[key];
    }
    return "Contactez le service support : festygc24@gmail.com";
  }
  
  function addMessage(text, type) {
    var messages = document.getElementById('chatbotMessages');
    var div = document.createElement('div');
    div.className = 'chatbot-msg ' + type;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
  
  function sendMessage() {
    var input = document.getElementById('chatbotInput');
    var text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    setTimeout(function(){ addMessage(getBotResponse(text), 'bot'); }, 400);
  }
  
  document.getElementById('chatbotSend').addEventListener('click', sendMessage);
  document.getElementById('chatbotInput').addEventListener('keypress', function(e){ if (e.key === 'Enter') sendMessage(); });
  document.querySelectorAll('.chatbot-suggestion').forEach(function(el){
    el.addEventListener('click', function(){
      var msg = this.getAttribute('data-msg');
      addMessage(msg, 'user');
      setTimeout(function(){ addMessage(getBotResponse(msg), 'bot'); }, 400);
    });
  });
  document.getElementById('chatbotToggle').addEventListener('click', function(){ document.getElementById('chatbotWindow').classList.toggle('open'); });
  
  function showChatbot() { document.getElementById('chatbotContainer').classList.add('visible'); }
  function hideChatbot() { document.getElementById('chatbotContainer').classList.remove('visible'); }
  
  /* ========== EMAILJS ========== */
  emailjs.init("EPv4uQ-07o7jvbIDE");
  var currentName = "", currentEmail = "", currentBarcodeValue = "";
  var TARIF = 3000, SUPPORT = "festygc24@gmail.com";
  var DEV_EMAILS = ["jeaneudesavocegamou@gmail.com", "Agbomenougodwill21@gmail.com"];
  var EVENT_DATE = "23 Mai 2026";
  
  /* ========== RIDEAU ========== */
  var curtain = document.getElementById('theaterCurtain'),
      cLeft = document.getElementById('curtainLeft'),
      cRight = document.getElementById('curtainRight');
  var pres = document.getElementById('presentationPage'),
      bill = document.getElementById('billetteriePage');
  
  function setCurtainClosed() { cLeft.classList.remove('open'); cRight.classList.remove('open'); }
  function setCurtainOpen() { cLeft.classList.add('open'); cRight.classList.add('open'); }
  
  function openCurtain() {
    document.querySelectorAll('.nav-cta, .hero-cta-large, .cta-final-btn').forEach(function(b){ b.disabled = true; });
    curtain.style.display = 'flex';
    cLeft.style.transition = 'none'; cRight.style.transition = 'none';
    setCurtainClosed();
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        cLeft.style.transition = ''; cRight.style.transition = '';
        setCurtainOpen();
        setTimeout(function(){
          pres.style.display = 'none';
          bill.classList.add('active');
          curtain.style.display = 'none';
          showChatbot();
          document.querySelectorAll('.nav-cta, .hero-cta-large, .cta-final-btn').forEach(function(b){ b.disabled = false; });
        }, 950);
      });
    });
  }
  
  function closeCurtain() {
    hideChatbot();
    bill.classList.remove('active');
    pres.style.display = '';
    curtain.style.display = 'flex';
    cLeft.style.transition = 'none'; cRight.style.transition = 'none';
    setCurtainOpen();
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        cLeft.style.transition = ''; cRight.style.transition = '';
        setCurtainClosed();
        setTimeout(function(){ curtain.style.display = 'none'; }, 950);
      });
    });
  }
  
  document.getElementById('openBilletterieBtn').addEventListener('click', openCurtain);
  document.getElementById('openBilletterieBtnBottom').addEventListener('click', openCurtain);
  document.getElementById('openBilletterieBtnFinal').addEventListener('click', openCurtain);
  document.getElementById('backToPresentationBtn').addEventListener('click', closeCurtain);
  document.getElementById('backToPresentation').addEventListener('click', function(e){ e.preventDefault(); closeCurtain(); });
  
  /* ========== BILLETTERIE ========== */
  function loading(ms){
    ms = ms || 3000;
    var ov = document.getElementById('loadingOverlay');
    ov.classList.remove('hidden');
    return new Promise(function(r){ setTimeout(function(){ ov.classList.add('hidden'); r(); }, ms); });
  }
  
  function renderTicket(n, e){
    currentBarcodeValue = 'FESTY-GC-' + n.toUpperCase().replace(/\s+/g, '-');
    document.getElementById('ticketHolderName').textContent = n.toUpperCase();
    document.getElementById('ticketEmail').textContent = e;
    // Code-barres en BLANC pour une meilleure lisibilité sur fond sombre
    JsBarcode("#barcodeCanvas", currentBarcodeValue, {
      format: "CODE128",
      width: 1.8,
      height: 50,
      displayValue: false,
      margin: 0,
      background: "transparent",
      lineColor: "#FFFFFF"
    });
  }
  
  function sendEmail(n, e){
    var code = 'FESTY-GC-' + n.toUpperCase().replace(/\s+/g, '-');
    return new Promise(function(resolve, reject){
      var c = document.createElement('canvas');
      JsBarcode(c, code, {
        format: "CODE128",
        width: 2,
        height: 60,
        displayValue: false,
        margin: 10,
        background: "#fff",
        lineColor: "#000"
      });
      setTimeout(function(){
        var b64 = c.toDataURL('image/png');
        emailjs.send("service_ljozok4", "template_7nnhdbr", {
          to_name: n, to_email: e, name: n, email: e, ticket_code: code,
          event: "FESTY GC 2026", lieu: "Restaurant Le Modon, Lokossa",
          date: EVENT_DATE, heure: "19h00",  // Changé de 22h00 à 19h00
          type: "DJ & Buffet",
          restauration: "Concours d'éloquence", tarif: "3000 FCFA", barcode_image: b64
        }).then(resolve).catch(reject);
      }, 150);
    });
  }
  
  function downloadPDF(){
    var btn = document.getElementById('downloadPdfAction');
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i>';
    html2canvas(document.getElementById('ticketOuter'), { scale: 2, useCORS: true, backgroundColor: null, allowTaint: true })
      .then(function(canvas){
        var iw = canvas.width, ih = canvas.height, ratio = ih / iw, pw = 210, ph = pw * ratio;
        var pdf = new jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: [ph, pw] });
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, pw, ph);
        pdf.save(currentBarcodeValue + '.pdf');
      })
      .catch(function(){ alert("Erreur lors de la génération du PDF."); })
      .finally(function(){ btn.disabled = false; btn.innerHTML = '<i class="fas fa-file-pdf"></i> PDF'; });
  }
  
  function downloadIMG(){
    var btn = document.getElementById('downloadImgAction');
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i>';
    html2canvas(document.getElementById('ticketOuter'), { scale: 2, useCORS: true, backgroundColor: null, allowTaint: true })
      .then(function(canvas){
        var a = document.createElement('a');
        a.download = currentBarcodeValue + '.png';
        a.href = canvas.toDataURL('image/png');
        a.click();
      })
      .catch(function(){ alert("Erreur lors de la génération de l'image."); })
      .finally(function(){ btn.disabled = false; btn.innerHTML = '<i class="fas fa-image"></i> Image'; });
  }
  
  function success(){
    renderTicket(currentName, currentEmail);
    document.getElementById("stepPayment").classList.add("hidden");
    document.getElementById("stepTicket").classList.remove("hidden");
    sendEmail(currentName, currentEmail)
      .then(function(){ document.getElementById('successNote').innerHTML = '<i class="fas fa-circle-check"></i> Ticket envoyé par email.'; })
      .catch(function(){ document.getElementById('successNote').innerHTML = '<i class="fas fa-exclamation-triangle"></i> Ticket affiché (email non envoyé).'; });
  }
  
  function fail(msg){
    var btn = document.getElementById('payNowBtn');
    btn.disabled = false; btn.innerHTML = '<i class="fas fa-lock"></i> Payer ' + TARIF + ' FCFA';
    var existing = document.querySelector('.error-note');
    if (existing) existing.remove();
    var d = document.createElement('div');
    d.className = 'error-note';
    d.innerHTML = '<div><i class="fas fa-exclamation-triangle"></i> ' + msg + '</div><div class="error-support">Support : <a href="mailto:' + SUPPORT + '">' + SUPPORT + '</a></div>';
    btn.parentNode.insertBefore(d, btn.nextSibling);
  }
  
  function isDev(email){ return DEV_EMAILS.indexOf(email.toLowerCase()) !== -1; }
  
  document.getElementById("validateInfoBtn").addEventListener("click", async function(){
    var n = document.getElementById("fullName").value.trim();
    var e = document.getElementById("emailAddress").value.trim();
    if (!n) return alert("Veuillez saisir votre nom complet.");
    if (!e || !e.includes("@")) return alert("Veuillez saisir un email valide.");
    currentName = n; currentEmail = e;
    document.getElementById("displayUserName").textContent = n;
    var btn = this;
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i>';
    await loading(3000);
    btn.disabled = false; btn.innerHTML = '<i class="fas fa-arrow-right"></i> Continuer';
    if (isDev(currentEmail)) {
      document.getElementById("stepForm").classList.add("hidden");
      success();
    } else {
      document.getElementById("stepForm").classList.add("hidden");
      document.getElementById("stepPayment").classList.remove("hidden");
    }
  });
  
  document.getElementById("backToFormBtn").addEventListener("click", function(){
    document.getElementById("stepForm").classList.remove("hidden");
    document.getElementById("stepPayment").classList.add("hidden");
    document.getElementById("stepTicket").classList.add("hidden");
  });
  
  document.getElementById("payNowBtn").addEventListener("click", function(){
    var btn = this;
    if (!currentName || !currentEmail) return;
    if (typeof FedaPay === 'undefined') return fail("Service de paiement indisponible. Réessayez.");
    btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i>';
    try {
      FedaPay.init({
        public_key: 'pk_live_PnaLjnojFALVQz_SK7w_VZZW',
        transaction: { amount: TARIF, description: 'Ticket FESTY GC — ' + currentName },
        customer: { email: currentEmail, lastname: currentName },
        onComplete: function(r){
          if (r && (r.reason === "approved" || (r.transaction && r.transaction.status === "approved"))) {
            success();
          } else {
            fail("Paiement non confirmé. Veuillez réessayer.");
          }
        },
        onError: function(){ fail("Erreur technique lors du paiement."); }
      }).open();
    } catch (err) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-lock"></i> Payer ' + TARIF + ' FCFA';
      fail("Impossible d'ouvrir le module de paiement.");
    }
  });
  
  document.getElementById("downloadPdfAction").addEventListener("click", downloadPDF);
  document.getElementById("downloadImgAction").addEventListener("click", downloadIMG);
  })();