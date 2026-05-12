/* ============================================
   KENNZEICHNUNG KI-GENERIERTER CODE
   ============================================
   Die folgenden Funktionen wurden mit Unterstützung
   von KI erstellt (Burger-Menü, Produktfilter):
   - Burger-Menü Toggle
   - Produktfilter mit Kategorie-Auswahl
   
   Alle anderen Funktionen (Formular-Validierung, Animationen)
   wurden selbst erstellt.
   ============================================ */

// ========== BURGER-MENU FUNKTION (KI-generiert - gekennzeichnet) ==========
// Dieser Code wurde mit Unterstützung von KI erstellt

document.addEventListener('DOMContentLoaded', function () {
  const burgerBtn = document.getElementById('burgerBtn')
  const navMenu = document.getElementById('navMenu')

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', function () {
      navMenu.classList.toggle('active')

      // Optional: Animation des Burger-Icons (X bei geöffnet)
      if (navMenu.classList.contains('active')) {
        burgerBtn.style.transform = 'rotate(90deg)'
      } else {
        burgerBtn.style.transform = 'rotate(0deg)'
      }
    })
  }
})

// JS for Filter
// ========== PRODUKTFILTER (KI-generiert) ==========
document.addEventListener('DOMContentLoaded', function () {
  const filterBtns = document.querySelectorAll('.filter-btn')
  const produktCards = document.querySelectorAll('.produkt-card')

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      // Aktiven Button markieren
      filterBtns.forEach((b) => b.classList.remove('active'))
      this.classList.add('active')

      const filterValue = this.getAttribute('data-filter')

      produktCards.forEach((card) => {
        if (
          filterValue === 'all' ||
          card.getAttribute('data-kategorie') === filterValue
        ) {
          card.style.display = 'block'
          // Kleine Animation beim Einblenden
          card.style.animation = 'fadeInUp 0.4s ease'
        } else {
          card.style.display = 'none'
        }
      })
    })
  })
})

// Formular
// ========== FORMULAR VALIDIERUNG (selbst erstellt) ==========
function validiereFormular(formId) {
  const form = document.getElementById(formId)
  if (!form) return

  form.addEventListener('submit', function (event) {
    let isValid = true
    const inputs = form.querySelectorAll(
      'input[required], textarea[required], select[required]'
    )

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false
        input.style.borderColor = 'red'

        // Fehlermeldung anzeigen
        let errorMsg = input.parentElement.querySelector('.error-message')
        if (!errorMsg) {
          errorMsg = document.createElement('small')
          errorMsg.className = 'error-message'
          errorMsg.style.color = 'red'
          input.parentElement.appendChild(errorMsg)
        }
        errorMsg.textContent = 'Dieses Feld ist erforderlich'
      } else {
        input.style.borderColor = '#ccc'
        const errorMsg = input.parentElement.querySelector('.error-message')
        if (errorMsg) errorMsg.textContent = ''
      }
    })

    if (!isValid) {
      event.preventDefault()
      alert('Bitte fülle alle Pflichtfelder aus.')
    } else {
      alert('Vielen Dank für deine Anfrage! Wir melden uns bald.')
    }
  })
}

// Validierung starten
document.addEventListener('DOMContentLoaded', function () {
  validiereFormular('anfrageForm') // Formular auf produkte.html
  validiereFormular('kontaktForm') // Formular auf kontakt.html
})
