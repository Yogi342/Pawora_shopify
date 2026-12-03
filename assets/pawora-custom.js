/**
 * PAWORA Premium Pet Wellness Interactive JS Engine
 * Features: Pet Routine Quiz, Cart Drawer Rewards, Before/After Slider, Quick-Add
 */

function initAllPawora() {
  initQuiz();
  initVideoRow();
  initCartDrawer();
  initQuickAdd();
  initMobileMenu();
  initProductPage();
  initScrollAnimations();
  initButtonEffects();
  initBackToTop();
  initCollectionFilter();
  initPolicyModals();
  initEmotionalSlider();
  init3DTilt();
  initLuckyGiftAndUrgency();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllPawora);
} else {
  initAllPawora();
}

/* ==========================================================================
   1. INTERACTIVE PET ROUTINE & WELLNESS QUIZ
   ========================================================================== */
function initQuiz() {
  const quizSection = document.querySelector('.pawora-quiz-container');
  if (!quizSection) return;

  let currentStep = 1;
  const totalSteps = 3;

  const quizState = {
    petType: 'dog',
    playStyle: 'chewer',
    mainGoal: 'boredom'
  };

  const stepElements = quizSection.querySelectorAll('.pawora-quiz-step');
  const progressFill = quizSection.querySelector('.pawora-quiz-progress-fill');
  const stepLabel = quizSection.querySelector('.pawora-quiz-step-label');
  const prevBtn = quizSection.querySelector('#pawora-quiz-prev');
  const nextBtn = quizSection.querySelector('#pawora-quiz-next');
  const restartBtn = quizSection.querySelector('#pawora-quiz-restart');

  // Option selection
  quizSection.querySelectorAll('.pawora-quiz-option-card').forEach(card => {
    card.addEventListener('click', function() {
      const parentStep = this.closest('.pawora-quiz-step');
      parentStep.querySelectorAll('.pawora-quiz-option-card').forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');

      const stepNum = parseInt(parentStep.dataset.step);
      const val = this.dataset.value;

      if (stepNum === 1) quizState.petType = val;
      if (stepNum === 2) quizState.playStyle = val;
      if (stepNum === 3) quizState.mainGoal = val;
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep < totalSteps) {
        currentStep++;
        updateQuizStep();
      } else if (currentStep === totalSteps) {
        currentStep = 4; // Results Step
        showQuizResults();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateQuizStep();
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      currentStep = 1;
      updateQuizStep();
    });
  }

  function updateQuizStep() {
    stepElements.forEach(el => {
      if (parseInt(el.dataset.step) === currentStep) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    if (currentStep <= totalSteps) {
      if (progressFill) progressFill.style.width = `${(currentStep / totalSteps) * 100}%`;
      if (stepLabel) stepLabel.textContent = `Step ${currentStep} of ${totalSteps}`;
      if (prevBtn) prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-flex';
      if (nextBtn) {
        nextBtn.style.display = 'inline-flex';
        nextBtn.textContent = currentStep === totalSteps ? 'See Pet Toy Match 🐾' : 'Next Step →';
      }
    } else {
      if (progressFill) progressFill.style.width = '100%';
      if (stepLabel) stepLabel.textContent = 'Custom Pet Toy Match ✨';
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
    }
  }

  function showQuizResults() {
    stepElements.forEach(el => el.classList.remove('active'));
    const resultStep = quizSection.querySelector('.pawora-quiz-step[data-step="4"]');
    if (!resultStep) return;
    resultStep.classList.add('active');

    // Dynamic result matching based on selections
    const resultTitle = resultStep.querySelector('#pawora-res-title');
    const resultDesc = resultStep.querySelector('#pawora-res-desc');
    const resultPrice = resultStep.querySelector('#pawora-res-price');
    const resultLink = resultStep.querySelector('#pawora-res-link');
    const resultBtnText = resultStep.querySelector('#pawora-res-btn-text');

    if (quizState.petType === 'cat') {
      if (resultLink) resultLink.href = '/collections/all?category=cat';
      if (resultBtnText) resultBtnText.textContent = 'Shop Cat Play Bundle 🐈';

      if (quizState.playStyle === 'fetcher' || quizState.mainGoal === 'bonding') {
        if (resultTitle) resultTitle.textContent = 'PAWORA Feline Laser & Feather Hunter Bundle';
        if (resultDesc) resultDesc.textContent = 'Includes Telescopic Feather Wand + Automatic Laser Tumbler + Crinkle Mice for indoor feline exercise.';
        if (resultPrice) resultPrice.textContent = '₹799 (Save 20%)';
      } else if (quizState.mainGoal === 'anxiety' || quizState.playStyle === 'cuddler') {
        if (resultTitle) resultTitle.textContent = 'PAWORA Organic Catnip Euphoria & Calming Pack';
        if (resultDesc) resultDesc.textContent = '100% Organic Catnip Infused Wall Rollers + Silvervine Dental Chew Sticks for pure feline bliss.';
        if (resultPrice) resultPrice.textContent = '₹699 (Save 20%)';
      } else {
        if (resultTitle) resultTitle.textContent = 'PAWORA Kitty IQ Maze & Treat Tumbler Box';
        if (resultDesc) resultDesc.textContent = 'Interactive Treat Puzzle Board + Wobble Snack Tumbler to stimulate feline hunting and problem-solving.';
        if (resultPrice) resultPrice.textContent = '₹849 (Save 25%)';
      }
    } else {
      if (resultLink) resultLink.href = '/collections/all?category=dog';
      if (resultBtnText) resultBtnText.textContent = 'Shop Dog Play Bundle 🐕';

      if (quizState.playStyle === 'chewer') {
        if (resultTitle) resultTitle.textContent = 'PAWORA Heavy-Chewer Dental & Durability Pack';
        if (resultDesc) resultDesc.textContent = 'Natural Hevea Rubber Bone + Heavy Chew Ring. Ultra-durable, cleans teeth, and withstands serious jaw pressure.';
        if (resultPrice) resultPrice.textContent = '₹899 (Save 20%)';
      } else if (quizState.playStyle === 'thinker' || quizState.mainGoal === 'anxiety') {
        if (resultTitle) resultTitle.textContent = 'PAWORA IQ Brain & Calming Snuffle Bundle';
        if (resultDesc) resultDesc.textContent = 'Includes Multi-Layer Garden Snuffle Mat + IQ Treat Tumbler to slow fast feeding and calm high-energy minds.';
        if (resultPrice) resultPrice.textContent = '₹999 (Save 25%)';
      } else {
        if (resultTitle) resultTitle.textContent = 'PAWORA Complete Canine Enrichment Starter Box';
        if (resultDesc) resultDesc.textContent = 'Interactive Fetch Ball + Squeaky Plush Burrow + Ultra-Tough Rubber Chew Bone for total playtime happiness.';
        if (resultPrice) resultPrice.textContent = '₹1,199 (Save 30%)';
      }
    }
  }
}

/* ==========================================================================
   2. INTERACTIVE VIDEO ROW ENGINE
   ========================================================================== */
function initVideoRow() {
  const cards = document.querySelectorAll('.pawora-vcard');
  if (!cards.length) return;

  // 1. Audio Mute / Unmute Toggle
  const soundBtns = document.querySelectorAll('.pawora-vcard-sound-btn');
  soundBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.pawora-vcard');
      const video = card ? card.querySelector('.pawora-vcard-video') : null;
      if (!video) return;

      const willUnmute = video.muted;

      // Mute all other videos first
      document.querySelectorAll('.pawora-vcard-video').forEach(v => {
        v.muted = true;
        const otherCard = v.closest('.pawora-vcard');
        if (otherCard) {
          const mIcon = otherCard.querySelector('.pawora-icon-muted');
          const uIcon = otherCard.querySelector('.pawora-icon-unmuted');
          if (mIcon) mIcon.style.display = 'block';
          if (uIcon) uIcon.style.display = 'none';
        }
      });

      video.muted = !willUnmute;
      const iconMuted = btn.querySelector('.pawora-icon-muted');
      const iconUnmuted = btn.querySelector('.pawora-icon-unmuted');

      if (video.muted) {
        if (iconMuted) iconMuted.style.display = 'block';
        if (iconUnmuted) iconUnmuted.style.display = 'none';
      } else {
        if (iconMuted) iconMuted.style.display = 'none';
        if (iconUnmuted) iconUnmuted.style.display = 'block';
      }
    });
  });

  // 2. Play / Pause Intersection Observer
  const videos = document.querySelectorAll('.pawora-vcard-video');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.play().catch(() => {});
        } else {
          entry.target.pause();
        }
      });
    }, { threshold: 0.2 });
    videos.forEach(v => observer.observe(v));
  }
}

/* ==========================================================================
   3. SMART CART DRAWER WITH TIERED REWARDS
   ========================================================================== */
function initCartDrawer() {
  const drawer = document.querySelector('.pawora-cart-drawer');
  const backdrop = document.querySelector('.pawora-cart-drawer-backdrop, .pawora-cart-drawer-overlay');
  const closeBtn = document.querySelector('.pawora-drawer-close, .pawora-cart-close-btn');
  const openBtns = document.querySelectorAll('[data-pawora-open-cart]');

  if (!drawer) return;

  window.openPaworaCart = function() {
    drawer.classList.add('active', 'open');
    if (backdrop) backdrop.classList.add('active', 'open');
    document.body.style.overflow = 'hidden';
    refreshCartDrawer();
  };

  window.closePaworaCart = function() {
    drawer.classList.remove('active', 'open');
    if (backdrop) backdrop.classList.remove('active', 'open');
    document.body.style.overflow = '';
  };

  openBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openPaworaCart();
  }));

  if (closeBtn) closeBtn.addEventListener('click', closePaworaCart);
  if (backdrop) backdrop.addEventListener('click', closePaworaCart);

  // Global delegated click listener for any close trigger or empty cart CTA
  document.addEventListener('click', (e) => {
    const closeEl = e.target.closest('[data-pawora-close-cart], .pawora-drawer-close, .pawora-cart-close-btn, .pawora-cart-drawer-backdrop');
    if (closeEl) {
      closePaworaCart();
    }
  });

  // Rewards calculation
  window.updateRewardsBar = function(subtotalPaise) {
    const subtotal = subtotalPaise / 100; // in INR Rupees
    const progressFill = document.querySelector('.pawora-rewards-fill');
    const rewardsMsg = document.querySelector('.pawora-rewards-msg');
    if (!progressFill || !rewardsMsg) return;

    const tier1 = 499; // Free Shipping
    const tier2 = 999; // Free Toy/Balm
    const tier3 = 1499; // 10% Off

    let pct = 0;
    if (subtotal < tier1) {
      pct = (subtotal / tier1) * 33.3;
      rewardsMsg.innerHTML = `✈️ Add <strong>₹${Math.ceil(tier1 - subtotal)}</strong> more for <strong>FREE International Delivery</strong> (7–14 Days)!`;
    } else if (subtotal < tier2) {
      pct = 33.3 + ((subtotal - tier1) / (tier2 - tier1)) * 33.3;
      rewardsMsg.innerHTML = `🐾 Free Delivery Unlocked! Add <strong>₹${Math.ceil(tier2 - subtotal)}</strong> for a <strong>FREE Pet Toy</strong>!`;
    } else if (subtotal < tier3) {
      pct = 66.6 + ((subtotal - tier2) / (tier3 - tier2)) * 33.4;
      rewardsMsg.innerHTML = `🎁 Free Toy Unlocked! Add <strong>₹${Math.ceil(tier3 - subtotal)}</strong> for <strong>Extra 10% Off</strong>!`;
    } else {
      pct = 100;
      rewardsMsg.innerHTML = `🎉 <strong>VIP Reward Unlocked!</strong> Free International Delivery + Free Toy + 10% Off!`;
    }

    progressFill.style.width = `${Math.min(pct, 100)}%`;
  };

  window.changeCartItemQty = function(itemKey, newQty) {
    const itemsList = document.getElementById('pawora-drawer-items-list');
    if (itemsList) {
      itemsList.style.opacity = '0.5';
      itemsList.style.pointerEvents = 'none';
    }

    const payload = {
      id: itemKey,
      quantity: Math.max(0, parseInt(newQty) || 0)
    };

    fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(() => {
      refreshCartDrawer();
    })
    .catch(err => {
      console.error('Error changing cart quantity:', err);
      refreshCartDrawer();
    })
    .finally(() => {
      if (itemsList) {
        itemsList.style.opacity = '1';
        itemsList.style.pointerEvents = 'auto';
      }
    });
  };

  window.refreshCartDrawer = function() {
    fetch('/cart.js')
      .then(res => res.json())
      .then(cart => {
        const countBadges = document.querySelectorAll('.pawora-cart-count-badge, .pawora-cart-count-badge-inline');
        countBadges.forEach(b => b.textContent = cart.item_count);
        updateRewardsBar(cart.total_price);

        const subtotalVal = document.getElementById('pawora-drawer-subtotal-val');
        if (subtotalVal) {
          const rupees = (cart.total_price / 100).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          });
          subtotalVal.textContent = 'Rs. ' + rupees;
        }

        const itemsList = document.getElementById('pawora-drawer-items-list');
        if (itemsList) {
          if (!cart.items || cart.items.length === 0) {
            const emptyIconHtml = window.paworaIconUrl 
              ? `<img src="${window.paworaIconUrl}" alt="PAWORA" width="60" height="60" class="pawora-cart-empty-paw" />`
              : '🐾';
            itemsList.innerHTML = `
              <div class="pawora-cart-empty-state">
                <div class="pawora-cart-empty-icon">${emptyIconHtml}</div>
                <div class="pawora-cart-empty-title">Your pet play cart is empty!</div>
                <p class="pawora-cart-empty-desc">Discover our vet-approved puzzle toys, chews, and catnip teasers.</p>
                <a href="/collections/all" class="pawora-btn-primary pawora-btn-sm" data-pawora-close-cart>
                  <span>Explore All Toys →</span>
                </a>
              </div>
            `;
          } else {
            itemsList.innerHTML = cart.items.map(item => {
              const itemImg = item.image || 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=160&q=80';
              const itemPrice = (item.final_line_price / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              const variantTitle = (item.variant_title && item.variant_title !== 'Default Title') ? `<div class="pawora-cart-item-variant">${item.variant_title}</div>` : '';

              return `
                <div class="pawora-cart-item" data-key="${item.key}">
                  <img class="pawora-cart-item-img" src="${itemImg}" alt="${item.title}" width="64" height="64">
                  <div class="pawora-cart-item-info">
                    <div class="pawora-cart-item-header">
                      <div class="pawora-cart-item-title">${item.product_title || item.title}</div>
                      <button type="button" class="pawora-cart-item-remove" onclick="changeCartItemQty('${item.key}', 0)" title="Remove item" aria-label="Remove item">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      </button>
                    </div>
                    ${variantTitle}
                    <div class="pawora-cart-item-bottom">
                      <div class="pawora-drawer-qty-stepper">
                        <button type="button" class="pawora-drawer-qty-btn" onclick="changeCartItemQty('${item.key}', ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
                        <span class="pawora-drawer-qty-num">${item.quantity}</span>
                        <button type="button" class="pawora-drawer-qty-btn" onclick="changeCartItemQty('${item.key}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
                      </div>
                      <div class="pawora-cart-item-price">Rs. ${itemPrice}</div>
                    </div>
                  </div>
                </div>
              `;
            }).join('');
          }
        }
      })
      .catch(() => {});
  };
}

/* ==========================================================================
   4. QUICK ADD TO CART
   ========================================================================== */
function initQuickAdd() {
  document.querySelectorAll('[data-pawora-quick-add]').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const variantId = this.dataset.variantId;

      // Safe fallback if clicked without variant ID
      if (!variantId) {
        const cardLink = this.closest('a') || this.closest('.pawora-product-card')?.querySelector('a') || this.closest('.pawora-quiz-result-box')?.querySelector('a');
        if (cardLink && cardLink.href) {
          window.location.href = cardLink.href;
          return;
        }
        window.location.href = '/collections/all';
        return;
      }

      const originalText = this.innerHTML;

      this.innerHTML = '<span>Adding...</span>';
      this.disabled = true;

      const formData = {
        items: [{
          id: variantId,
          quantity: 1
        }]
      };

      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      .then(response => response.json())
      .then(() => {
        this.innerHTML = '<span>✓ Added!</span>';
        setTimeout(() => {
          this.innerHTML = originalText;
          this.disabled = false;
        }, 1500);
        if (window.openPaworaCart) {
          window.openPaworaCart();
        }
      })
      .catch(() => {
        this.innerHTML = originalText;
        this.disabled = false;
        if (window.openPaworaCart) window.openPaworaCart();
      });
    });
  });
}

/* ==========================================================================
   5. MOBILE DRAWER & CATEGORY ACCORDIONS
   ========================================================================== */
function initMobileMenu() {
  const mobileDrawer = document.getElementById('pawora-mobile-menu');
  const openButtons = document.querySelectorAll('[data-pawora-open-mobile-menu]');
  const closeButtons = document.querySelectorAll('[data-pawora-close-mobile-menu]');

  if (mobileDrawer) {
    openButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        mobileDrawer.classList.add('active', 'open');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    closeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        mobileDrawer.classList.remove('active', 'open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });

    // Accordions inside drawer
    mobileDrawer.querySelectorAll('.pawora-accordion-btn').forEach(accBtn => {
      accBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const parentItem = this.closest('.pawora-accordion-item');
        if (parentItem) {
          parentItem.classList.toggle('open');
        }
      });
    });
  }
}

/* ==========================================================================
   6. PRODUCT PAGE ENGINE (WILD ONE PDP ARCHITECTURE)
   ========================================================================== */
function initProductPage() {
  // If PDP section has its own master gallery controller, prevent duplicate listeners
  if (document.getElementById('pawora-media-box') || document.querySelector('.pawora-pdp-section')) {
    return;
  }

  // 1. Gallery Image Switching
  const thumbs = document.querySelectorAll('.pawora-gallery-thumb, .pawora-thumb-item, .pawora-wo-thumb');
  const mainImg = document.getElementById('pawora-main-product-img') || document.getElementById('pawora-featured-img');
  const prevArrow = document.getElementById('pawora-gallery-prev') || document.getElementById('pawora-wo-prev');
  const nextArrow = document.getElementById('pawora-gallery-next') || document.getElementById('pawora-wo-next');
  const mobileDots = document.querySelectorAll('.pawora-wo-dot');
  let currentMediaIndex = 0;

  function switchGalleryImage(index) {
    if (typeof window.paworaSetGalleryMedia === 'function') {
      window.paworaSetGalleryMedia(index);
      return;
    }
    if (!thumbs.length && !mobileDots.length) return;
    const total = thumbs.length || mobileDots.length;
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;

    currentMediaIndex = index;

    thumbs.forEach((t, idx) => {
      if (idx === index) {
        t.classList.add('active');
        t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        t.classList.remove('active');
      }
    });

    mobileDots.forEach((d, idx) => {
      if (idx === index) {
        d.classList.add('active');
      } else {
        d.classList.remove('active');
      }
    });

    const targetThumb = thumbs[index];
    const newSrc = targetThumb ? targetThumb.dataset.imageSrc : null;
    if (mainImg && newSrc) {
      mainImg.style.opacity = '0.35';
      setTimeout(() => {
        mainImg.src = newSrc;
        mainImg.style.opacity = '1';
      }, 100);
    }
  }

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => switchGalleryImage(idx));
  });

  mobileDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => switchGalleryImage(idx));
  });

  if (prevArrow) {
    prevArrow.addEventListener('click', () => switchGalleryImage(currentMediaIndex - 1));
  }

  if (nextArrow) {
    nextArrow.addEventListener('click', () => switchGalleryImage(currentMediaIndex + 1));
  }

  // 2. Quantity Stepper
  const qtyInput = document.getElementById('pawora-quantity');
  const minusBtn = document.getElementById('pawora-qty-minus');
  const plusBtn = document.getElementById('pawora-qty-plus');

  if (qtyInput && minusBtn && plusBtn) {
    minusBtn.addEventListener('click', () => {
      let current = parseInt(qtyInput.value) || 1;
      if (current > 1) {
        qtyInput.value = current - 1;
      }
    });

    plusBtn.addEventListener('click', () => {
      let current = parseInt(qtyInput.value) || 1;
      if (current < 99) {
        qtyInput.value = current + 1;
      }
    });
  }

  // 3. Variant Selector & Live Price/Image Updates
  const jsonScript = document.getElementById('pawora-product-json');
  let productData = null;
  try {
    if (jsonScript) {
      productData = JSON.parse(jsonScript.textContent);
    }
  } catch (e) {}

  const optionRadios = document.querySelectorAll('.pawora-option-radio');
  const variantIdInput = document.getElementById('pawora-variant-id');
  const currentPriceEl = document.getElementById('pawora-current-price');
  const comparePriceEl = document.getElementById('pawora-compare-price');
  const saveTagEl = document.getElementById('pawora-save-tag');
  const atcBtn = document.getElementById('pawora-submit-atc');
  const atcText = atcBtn ? atcBtn.querySelector('.pawora-atc-text') : null;

  function updateSelectedVariant() {
    if (!productData || !productData.variants) return;

    const selectedOptions = [];
    const optionGroups = document.querySelectorAll('.pawora-option-group, .pawora-wo-option-group');

    optionGroups.forEach((group, idx) => {
      const checkedRadio = group.querySelector('.pawora-option-radio:checked');
      if (checkedRadio) {
        selectedOptions.push(checkedRadio.value);
        const labelVal = document.getElementById(`pawora-opt-val-${idx}`);
        if (labelVal) labelVal.textContent = checkedRadio.value;
      }
    });

    const matchedVariant = productData.variants.find(variant => {
      return variant.options.every((opt, i) => opt === selectedOptions[i]);
    });

    if (matchedVariant) {
      if (variantIdInput) variantIdInput.value = matchedVariant.id;

      const priceStr = formatMoney(matchedVariant.price);

      if (currentPriceEl) {
        currentPriceEl.textContent = priceStr;
      }

      if (matchedVariant.compare_at_price > matchedVariant.price) {
        if (comparePriceEl) {
          comparePriceEl.textContent = formatMoney(matchedVariant.compare_at_price);
          comparePriceEl.style.display = 'inline';
        }
        if (saveTagEl) {
          const discount = Math.round(((matchedVariant.compare_at_price - matchedVariant.price) / matchedVariant.compare_at_price) * 100);
          saveTagEl.textContent = `SAVE ${discount}%`;
          saveTagEl.style.display = 'inline-block';
        }
      } else {
        if (comparePriceEl) comparePriceEl.style.display = 'none';
        if (saveTagEl) saveTagEl.style.display = 'none';
      }

      if (atcBtn) {
        if (matchedVariant.available) {
          atcBtn.disabled = false;
          if (atcText) atcText.innerHTML = `Add to Cart 🛒 &bull; ${priceStr}`;
        } else {
          atcBtn.disabled = true;
          if (atcText) atcText.textContent = 'Sold Out ❌';
        }
      }

      // Update image if variant has a featured image
      if (matchedVariant.featured_image && matchedVariant.featured_image.src && mainImg) {
        let imgSrc = matchedVariant.featured_image.src;
        if (imgSrc.startsWith('//')) imgSrc = 'https:' + imgSrc;
        mainImg.src = imgSrc;
        thumbs.forEach((t, idx) => {
          if (t.dataset.mediaId == matchedVariant.featured_image.id) {
            currentMediaIndex = idx;
            thumbs.forEach(other => other.classList.remove('active'));
            t.classList.add('active');
          }
        });
      }
    }
  }

  function formatMoney(cents) {
    const rupees = (cents / 100).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return `Rs. ${rupees}`;
  }

  optionRadios.forEach(radio => {
    radio.addEventListener('change', updateSelectedVariant);
  });

  // 4. Product Form AJAX Submission
  const productForm = document.getElementById('pawora-product-form');
  if (productForm) {
    productForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (atcBtn) atcBtn.disabled = true;
      if (atcText) atcText.textContent = 'Adding to Cart...';

      const formData = new FormData(this);

      fetch('/cart/add.js', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(() => {
        if (atcText) atcText.textContent = '✓ Added to Cart!';
        setTimeout(() => {
          if (atcBtn) atcBtn.disabled = false;
          updateSelectedVariant();
        }, 1200);

        if (window.openPaworaCart) window.openPaworaCart();
        if (window.refreshCartDrawer) window.refreshCartDrawer();
      })
      .catch(() => {
        if (atcBtn) atcBtn.disabled = false;
        updateSelectedVariant();
        if (window.openPaworaCart) window.openPaworaCart();
      });
    });
  }

  // 5. Wild One Accordions
  const accBtns = document.querySelectorAll('.pawora-wo-acc-btn');
  accBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const parentItem = this.closest('.pawora-wo-acc-item');
      if (parentItem) {
        parentItem.classList.toggle('active');
      }
    });
  });

  // 6. Fit Guide & Sizing Modals
  const openModalBtns = document.querySelectorAll('[data-pawora-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-pawora-close-modal]');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.dataset.paworaOpenModal;
      const modal = document.getElementById(`pawora-modal-${modalId}`);
      if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const openModals = document.querySelectorAll('.pawora-wo-modal.open');
      openModals.forEach(m => m.classList.remove('open'));
      document.body.style.overflow = '';
    });
  });

  // 7. Sticky Add to Cart Bar
  const stickyBar = document.getElementById('pawora-sticky-atc');
  const stickySubmit = document.getElementById('pawora-sticky-submit');

  if (stickyBar && atcBtn) {
    window.addEventListener('scroll', () => {
      const rect = atcBtn.getBoundingClientRect();
      if (rect.bottom < 0) {
        stickyBar.classList.add('visible');
      } else {
        stickyBar.classList.remove('visible');
      }
    }, { passive: true });

    if (stickySubmit) {
      stickySubmit.addEventListener('click', () => {
        if (atcBtn) atcBtn.click();
      });
    }
  }
}

/* ==========================================================================
   8. MODERN SCROLL REVEAL ANIMATIONS ENGINE
   ========================================================================== */
function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.pawora-scroll-reveal').forEach(el => el.classList.add('pawora-revealed'));
    return;
  }

  const selectorsToReveal = [
    '.pawora-section-header',
    '.pawora-product-card',
    '.pawora-trust-item',
    '.pawora-review-card',
    '.pawora-science-col',
    '.pawora-science-metric',
    '.pawora-pdp-gallery-wrap',
    '.pawora-pdp-details',
    '.pawora-trust-feature-card',
    '.pawora-vslider-header-wrap',
    '.pawora-vslider-stage-card',
    '.pawora-vslider-thumbs-wrap',
    '.pawora-hero-content',
    '.pawora-footer-brand',
    '.pawora-footer-grid > div'
  ];

  selectorsToReveal.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (!el.classList.contains('pawora-scroll-reveal')) {
        el.classList.add('pawora-scroll-reveal');
        const parent = el.parentElement;
        if (parent && (parent.classList.contains('pawora-featured-grid') || 
                       parent.classList.contains('pawora-trust-grid') || 
                       parent.classList.contains('pawora-reviews-grid') || 
                       parent.classList.contains('pawora-trust-feature-grid'))) {
          const siblings = Array.from(parent.children);
          const pos = siblings.indexOf(el);
          el.style.setProperty('--stagger', Math.min(pos, 5));
        }
      }
    });
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('pawora-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.pawora-scroll-reveal').forEach(el => {
    observer.observe(el);
  });
}

/* ==========================================================================
   9. BUTTON MICRO-INTERACTIONS & TACTILE RIPPLE
   ========================================================================== */
function initButtonEffects() {
  const btnSelectors = [
    '.pawora-btn-primary',
    '.pawora-btn-atc',
    '.pawora-simple-atc-btn',
    '.pawora-checkout-btn',
    '.pawora-quick-add-btn',
    '.pawora-cta-btn',
    '.pawora-newsletter-submit',
    '.pawora-vslider-btn',
    '.pawora-vslider-arrow',
    '.pawora-acc-visual-jump'
  ];

  const buttons = document.querySelectorAll(btnSelectors.join(', '));
  buttons.forEach(btn => {
    btn.classList.add('pawora-btn-fx');

    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'pawora-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ==========================================================================
   10. FLOATING BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  if (document.getElementById('pawora-back-to-top')) return;

  const btt = document.createElement('button');
  btt.type = 'button';
  btt.id = 'pawora-back-to-top';
  btt.className = 'pawora-back-to-top';
  btt.setAttribute('aria-label', 'Back to top of page');
  const iconImg = window.paworaIconUrl 
    ? `<img src="${window.paworaIconUrl}" alt="PAWORA" class="pawora-btt-icon" width="22" height="22" />`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>`;

  btt.innerHTML = `
    <div class="pawora-btt-inner">
      ${iconImg}
      <svg class="pawora-btt-arrow" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </div>
    <span class="pawora-btt-tooltip">Top</span>
  `;

  document.body.appendChild(btt);

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 380) {
          btt.classList.add('visible');
        } else {
          btt.classList.remove('visible');
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  btt.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   11. VIDEO ROW INTERACTION & AUDIO ENGINE
   ========================================================================== */
function initVideoRow() {
  const videoCards = document.querySelectorAll('.pawora-vcard');
  if (!videoCards.length) return;

  const allVideos = document.querySelectorAll('.pawora-vcard-video');

  videoCards.forEach(card => {
    const video = card.querySelector('.pawora-vcard-video');
    const soundBtn = card.querySelector('.pawora-vcard-sound-btn');
    if (!video || !soundBtn) return;

    const mutedIcon = soundBtn.querySelector('.pawora-icon-muted');
    const unmutedIcon = soundBtn.querySelector('.pawora-icon-unmuted');

    soundBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (video.muted) {
        // Mute all other videos first
        allVideos.forEach(v => {
          if (v !== video) {
            v.muted = true;
            const parent = v.closest('.pawora-vcard');
            if (parent) {
              const mI = parent.querySelector('.pawora-icon-muted');
              const uI = parent.querySelector('.pawora-icon-unmuted');
              if (mI) mI.style.display = 'block';
              if (uI) uI.style.display = 'none';
            }
          }
        });

        video.muted = false;
        if (mutedIcon) mutedIcon.style.display = 'none';
        if (unmutedIcon) unmutedIcon.style.display = 'block';
        video.play().catch(() => {});
      } else {
        video.muted = true;
        if (mutedIcon) mutedIcon.style.display = 'block';
        if (unmutedIcon) unmutedIcon.style.display = 'none';
      }
    });

    // Toggle play/pause when tapping video box
    const mediaBox = card.querySelector('.pawora-vcard-media-box');
    if (mediaBox) {
      mediaBox.addEventListener('click', (e) => {
        if (e.target.closest('.pawora-vcard-sound-btn') || e.target.closest('.pawora-vcard-product-tag')) {
          return;
        }
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }
  });

  // Autoplay optimization with IntersectionObserver
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target.querySelector('.pawora-vcard-video');
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.25 });

    videoCards.forEach(card => observer.observe(card));
  }
}

/* ==========================================================================
   12. SMART COLLECTION CATEGORY TAB FILTER
   ========================================================================== */
function initCollectionFilter() {
  const pillsContainer = document.getElementById('pawora-coll-filter-pills');
  const items = document.querySelectorAll('.pawora-coll-item');
  const countEl = document.getElementById('pawora-coll-count');
  if (!pillsContainer || !items.length) return;

  const pills = pillsContainer.querySelectorAll('.pawora-coll-pill');

  function filterCatalog(category) {
    let visibleCount = 0;

    items.forEach(item => {
      const cats = (item.dataset.categories || '').split(' ');
      if (category === 'all' || cats.includes(category)) {
        item.style.display = '';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
        visibleCount++;
      } else {
        item.style.display = 'none';
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
      }
    });

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${visibleCount}</strong> Vet-Approved Pet Toys`;
    }

    pills.forEach(p => {
      if (p.dataset.filter === category) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  }

  // Handle URL query parameter pre-selection (e.g. ?category=dog)
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category');
  if (initialCategory) {
    filterCatalog(initialCategory.toLowerCase());
  }

  // Handle pill clicks
  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = pill.dataset.filter || 'all';
      filterCatalog(filter);

      // Update URL without full page reload
      const newUrl = new URL(window.location);
      if (filter === 'all') {
        newUrl.searchParams.delete('category');
      } else {
        newUrl.searchParams.set('category', filter);
      }
      window.history.replaceState({}, '', newUrl);
    });
  });
}

/* ==========================================================================
   13. FOOTER POLICY MODAL VIEWER
   ========================================================================== */
function initPolicyModals() {
  const triggers = document.querySelectorAll('.pawora-policy-trigger');
  const modal = document.getElementById('pawora-policy-modal');
  if (!triggers.length || !modal) return;

  const titleEl = document.getElementById('pawora-policy-title');
  const bodyEl = document.getElementById('pawora-policy-body');
  const closeBtns = modal.querySelectorAll('[data-policy-close]');

  const policyData = {
    terms: {
      title: 'PAWORA Terms of Service',
      content: `
        <div class="pawora-policy-text">
          <h4>🐾 1. Our Commitment to Safe Pet Enrichment</h4>
          <p>Welcome to PAWORA. By accessing and purchasing from our store, you agree to our terms of service. All PAWORA enrichment toys, smart balls, and feeder puzzles are engineered using 100% pet-safe, non-toxic, BPA-free materials designed to promote animal health, mental stimulation, and happiness.</p>
          <h4>📦 2. International Fulfillment & Delivery</h4>
          <p>All PAWORA products are dispatched directly from our international warehouse facility. Standard delivery takes 7 to 14 business days across India. You will receive active real-time tracking links via SMS and email immediately upon carrier handover.</p>
          <h4>🛡️ 3. Safety & Supervised Play Guarantee</h4>
          <p>While all PAWORA toys undergo stringent durability and quality checks, no dog or cat toy is completely indestructible. We encourage pet parents to supervise initial play sessions to understand their pet's unique chewing style.</p>
          <h4>💬 4. Pet Happiness Team Support</h4>
          <p>Have questions about your order or need play advice? Reach our dedicated team anytime at <a href="/pages/contact">our Contact Page</a>.</p>
        </div>
      `
    },
    shipping: {
      title: 'Shipping & 30-Day Happy Tail Guarantee',
      content: `
        <div class="pawora-policy-text">
          <h4>✈️ FREE Tracked Shipping Across India</h4>
          <p>We are delighted to offer <strong>FREE tracked delivery</strong> on all orders over ₹499 across all pin codes in India. Orders below ₹499 carry a flat ₹49 nominal shipping fee.</p>
          <h4>📦 International Warehouse Dispatch (7 to 14 Business Days)</h4>
          <p>Every toy is carefully quality-inspected, packed with care, and dispatched from our international warehouse. Orders arrive at your doorstep within 7 to 14 business days across India with complete live tracking updates.</p>
          <h4>🐾 30-Day Happy Tail Guarantee</h4>
          <p>We want your dog or cat to be genuinely excited about their new toy. If for any reason your pet isn't thrilled, simply reach out to us within 30 days of delivery for a seamless replacement or hassle-free refund.</p>
          <h4>🔄 Easy Exchanges & Returns</h4>
          <p>Initiating a return or exchange is easy—simply message us via our <a href="/pages/contact">Contact Page</a> with your order number.</p>
        </div>
      `
    },
    privacy: {
      title: 'PAWORA Privacy Policy',
      content: `
        <div class="pawora-policy-text">
          <div style="background: rgba(46, 85, 54, 0.06); padding: 14px 18px; border-radius: 12px; margin-bottom: 18px; border-left: 4px solid #2E5536;">
            <p style="margin: 0; font-size: 13.5px; color: #2E5536; font-weight: 600;">
              🔒 <strong>Your Privacy Matters:</strong> At PAWORA, we cherish the trust you place in us. We never sell, rent, or trade your personal data to third parties. Every transaction is encrypted with bank-grade 256-Bit SSL security.
            </p>
          </div>

          <h4>🐾 1. Who We Are & Our Privacy Commitment</h4>
          <p>PAWORA Pet Enrichment ("PAWORA", "we", "us", or "our") is dedicated to designing and delivering premium, pet-safe enrichment toys, interactive smart balls, and feeder puzzles for dogs and cats across India and internationally. This Privacy Policy governs how PAWORA collects, utilizes, safeguards, and discloses personal information when you visit or make a purchase from our website (<strong>pawora.com</strong>).</p>
          <p>By browsing our store, creating an account, or placing an order, you agree to the collection and handling of your information in accordance with this Privacy Policy.</p>

          <h4>📋 2. Information We Collect</h4>
          <p>To provide exceptional service, seamless order fulfillment, and tailored enrichment advice, we collect the following categories of information:</p>
          <ul>
            <li><strong>Essential Contact & Delivery Details:</strong> Full name, shipping address, landmark, PIN code, email address, and phone number. Your phone number and address are strictly used to coordinate express courier dispatch and deliver automated SMS tracking updates.</li>
            <li><strong>Secure Transaction & Payment Data:</strong> All payments are processed through certified, PCI-DSS Level 1 compliant gateways (including Shopify Payments, Razorpay, UPI, credit/debit cards, and Net Banking). PAWORA does <em>not</em> store, process, or have access to your sensitive card numbers, CVV codes, or banking PINs.</li>
            <li><strong>Pet Enrichment Profiles (Voluntary):</strong> Information you choose to share with our Pet Happiness team (such as pet name, breed, age, weight, and chewing temperament) to help us recommend the most suitable enrichment puzzle or toy durability level.</li>
            <li><strong>Technical & Browsing Data:</strong> Your device IP address, browser type, operating system, time zone, and session browsing patterns to guarantee site stability, prevent fraudulent activity, and maintain persistent shopping cart sessions.</li>
          </ul>

          <h4>🎯 3. How We Use Your Personal Information</h4>
          <p>We process your data exclusively for legitimate business and customer service purposes, including:</p>
          <ul>
            <li><strong>Order Fulfillment & Dispatch:</strong> Verifying order details, conducting quality inspections, and dispatching packages from our international warehouse facility to your doorstep within our standard <strong>7 to 14 business days</strong> delivery timeframe.</li>
            <li><strong>Real-Time Delivery Notifications:</strong> Sending instant dispatch alerts, airway bill (AWB) numbers, and live tracking links via SMS and email.</li>
            <li><strong>Customer Care & 30-Day Guarantee:</strong> Honoring our <strong>30-Day Happy Tail Guarantee</strong>, processing warranty replacements, returns, or addressing play inquiries.</li>
            <li><strong>Fraud Prevention & Platform Security:</strong> Protecting pet parents and our storefront from unauthorized access, bot attacks, and fraudulent transactions.</li>
            <li><strong>Personalized Play Advice (Opt-In):</strong> Delivering enrichment guides, canine/feline wellness articles, and special VIP member discounts. You may unsubscribe from marketing emails at any time with a single click.</li>
          </ul>

          <h4>🛡️ 4. Zero Data Selling & Strict Information Sharing</h4>
          <p><strong>PAWORA will NEVER sell, lease, or monetize your personal information to third-party data brokers or marketing agencies.</strong> We disclose data solely to trusted operational partners bound by strict non-disclosure and data privacy covenants:</p>
          <ul>
            <li><strong>Logistics & Courier Carriers:</strong> Reputable global and domestic express carriers (such as DHL, FedEx, BlueDart, Delhivery, and India Post) solely to fulfill package transit and final-mile delivery.</li>
            <li><strong>Payment Gateways:</strong> Regulated, PCI-DSS compliant financial institutions to securely authenticate and settle transactions.</li>
            <li><strong>Cloud & Security Providers:</strong> Encrypted cloud hosting and CDN infrastructure ensuring rapid storefront loading and data protection.</li>
            <li><strong>Legal Compliance:</strong> Only when legally required by law, subpoena, or to protect the vital safety, property, or legal rights of PAWORA, our customers, or the public.</li>
          </ul>

          <h4>🍪 5. Cookies & Tracking Technologies</h4>
          <p>We use essential and performance cookies to optimize your shopping journey. These include:</p>
          <ul>
            <li><strong>Essential Session Cookies:</strong> Keeping your selected items in the cart while you browse and securing checkout sessions.</li>
            <li><strong>Performance & Analytics Cookies:</strong> Aggregated, non-personally identifiable metrics (such as page loading speeds and popular toy categories) to continually enhance our storefront experience.</li>
          </ul>
          <p>You can manage or disable cookies at any time via your browser settings, though doing so may prevent certain interactive features (like cart persistence) from functioning properly.</p>

          <h4>🔐 6. Data Security & Storage Standards</h4>
          <p>We protect your personal data with multi-layered technical and organizational safeguards:</p>
          <ul>
            <li>End-to-end <strong>256-Bit SSL/TLS encryption</strong> across every webpage, checkout form, and data transmission.</li>
            <li>Full adherence to the <strong>Payment Card Industry Data Security Standard (PCI-DSS)</strong>.</li>
            <li>Restricted, role-based administrative access requiring multi-factor authentication.</li>
            <li>Data minimization: We retain personal information only as long as necessary to complete delivery, honor our 30-day warranty commitments, comply with statutory tax regulations, and resolve any inquiries.</li>
          </ul>

          <h4>🌐 7. International Fulfillment & Cross-Border Data Flow</h4>
          <p>To provide high-end, innovative pet enrichment toys at fair direct-to-consumer prices, PAWORA coordinates fulfillment across international warehouse centers. When your shipping address is transmitted to our international freight and customs clearance couriers for transit, we ensure adequate cross-border data transfer safeguards, standardized contractual clauses, and encryption protocols are strictly maintained.</p>

          <h4>⚖️ 8. Your Legal Rights & Choices</h4>
          <p>Under applicable data privacy regulations (including the Indian Digital Personal Data Protection Act, GDPR, and CCPA principles), you have the right to:</p>
          <ul>
            <li><strong>Access:</strong> Request a digital summary of the personal information we maintain about you.</li>
            <li><strong>Correction:</strong> Update or rectify any outdated or inaccurate delivery or contact details.</li>
            <li><strong>Erasure:</strong> Request the deletion of your personal account data ("Right to be Forgotten"), subject to mandatory accounting or legal recordkeeping laws.</li>
            <li><strong>Marketing Opt-Out:</strong> Instantly opt out of promotional newsletters or SMS updates at any time.</li>
          </ul>
          <p>To exercise any of these rights, simply email our Data Privacy Officer at <a href="mailto:support@pawora.com">support@pawora.com</a> with the subject line <em>"Privacy Request"</em>.</p>

          <h4>🐾 9. Child Privacy Protection</h4>
          <p>PAWORA products and storefront services are designed exclusively for adult pet parents aged 18 and older. We do not knowingly collect personal data from minors under the age of 16. If we discover that personal information has been unintentionally collected from a minor, we will promptly delete it from our systems.</p>

          <h4>📞 10. Updates & Contacting Us</h4>
          <p>We may periodically update this Privacy Policy to reflect enhancements in our operational practices, courier technologies, or regulatory requirements. Any modifications will be posted here with an updated effective date.</p>
          <p>For any questions, concerns, or feedback regarding our privacy practices, our Pet Happiness team is always here for you:</p>
          <div style="background: #F8FBF8; padding: 14px 18px; border-radius: 12px; margin-top: 12px; border: 1px solid rgba(27, 51, 32, 0.08);">
            <p style="margin: 0 0 6px;"><strong>PAWORA Pet Enrichment</strong></p>
            <p style="margin: 0 0 6px;">📧 Email: <a href="mailto:support@pawora.com">support@pawora.com</a></p>
            <p style="margin: 0 0 6px;">💬 Customer Care: <a href="/pages/contact">PAWORA Contact Page</a></p>
            <p style="margin: 0; font-size: 13px; color: #5A7060;">📅 Last Updated: September 2026 | Certified Secure E-Commerce</p>
          </div>
        </div>
      `
    },
    returns: {
      title: 'PAWORA Refund & Returns Policy',
      content: `
        <div class="pawora-policy-text">
          <div style="background: rgba(46, 85, 54, 0.06); padding: 14px 18px; border-radius: 12px; margin-bottom: 18px; border-left: 4px solid #2E5536;">
            <p style="margin: 0; font-size: 13.5px; color: #2E5536; font-weight: 600;">
              🐾 <strong>Our 30-Day Happy Tail Guarantee:</strong> Pet happiness is at the heart of everything we do. If your dog or cat is not genuinely thrilled with their PAWORA toy, or if anything arrives damaged or incorrect, we promise to make it right with an immediate free replacement or hassle-free refund.
            </p>
          </div>

          <h4>🐾 1. 30-Day Happy Tail Guarantee Overview</h4>
          <p>We want both you and your pet to enjoy complete peace of mind. Every PAWORA enrichment toy, smart interactive ball, and feeder puzzle comes protected by our <strong>30-Day Happy Tail Guarantee</strong>. If you are not completely satisfied with your purchase, you have <strong>30 days from the date of delivery</strong> to contact us for a replacement, exchange, or refund.</p>

          <h4>📦 2. Damaged, Defective, or Transit-Flawed Items</h4>
          <p>Every toy undergoes strict multi-point quality and durability inspections before dispatch. However, in the rare event an item is damaged or experiences a technical flaw during transit:</p>
          <ul>
            <li><strong>How to Notify Us:</strong> Contact us within 30 days of receiving your package. Simply send an email to <a href="mailto:support@pawora.com">support@pawora.com</a> with your Order # and a quick photo or short video clearly showing the defect or damage.</li>
            <li><strong>Immediate Resolution:</strong> You can choose either an <strong>immediate complimentary replacement</strong> rushed to your doorstep, or a <strong>100% full refund</strong> credited back to your original payment method (UPI, Card, Net Banking).</li>
            <li><strong>Packaging Note:</strong> Due to international express air transit, external courier boxes may occasionally show light surface wrinkles or handling marks. If the product inside is intact and functioning, the item is considered undamaged. If the toy itself is affected in any way, it is 100% covered.</li>
          </ul>

          <h4>🔄 3. Incorrect Items, Wrong Size, or Missing Parts</h4>
          <p>We take pride in packaging accuracy. In the rare event of an order discrepancy:</p>
          <ul>
            <li><strong>Incorrect Product or Color:</strong> If you receive a different item, color, or model than ordered, send us a photo of the received item with your order confirmation. We will dispatch the correct item immediately at no additional cost.</li>
            <li><strong>Missing Accessories or Parts:</strong> If any component (such as a USB charging cable, treat tray, or spare tennis ball) is missing, we will immediately courier the missing piece to you free of charge.</li>
            <li><strong>Size Exchanges:</strong> If a puzzle or ball is too large or too small for your pet’s breed or mouth size, reach out to our team. We will gladly facilitate a smooth size exchange so your pet can play comfortably and safely.</li>
          </ul>

          <h4>✈️ 4. Delivery Timelines & Delayed Shipments</h4>
          <p>PAWORA orders are carefully prepared, packed, and dispatched from our specialized international warehouse facility:</p>
          <ul>
            <li><strong>Standard Tracked Delivery:</strong> Arrives at your doorstep within <strong>7 to 14 business days</strong> across India. You will receive active SMS tracking and courier Airway Bill (AWB) notifications upon handover.</li>
            <li><strong>Delivery Delay Protection:</strong> If carrier tracking has not updated or your shipment has not arrived within 30 business days of dispatch, our logistics team will open an automatic carrier tracer. If confirmed lost in transit, we will immediately issue a <strong>100% full refund or priority express reshipment</strong>.</li>
            <li><strong>Address Accuracy & Contact Phone:</strong> Please ensure your delivery address, PIN code, and phone number are accurate at checkout. Couriers (such as BlueDart, Delhivery, India Post, DHL, FedEx) require a valid contact number to coordinate delivery OTPs and door delivery. If a parcel is returned due to an invalid phone number or incorrect address, we will gladly arrange re-delivery once corrected details are verified.</li>
            <li><strong>Delivery Status Verification:</strong> If your tracking indicates "Delivered" but you have not received the parcel, please check with family members, household staff, or building security. If still misplaced, notify us within 5 business days, and we will initiate an official carrier delivery investigation with GPS delivery coordinate verification.</li>
          </ul>

          <h4>⏱️ 5. Order Cancellation & Modifications</h4>
          <p>We process orders swiftly to ensure fast international dispatch:</p>
          <ul>
            <li><strong>Before Dispatch (Within 12–24 Hours):</strong> You can modify or cancel your order for an immediate <strong>100% full refund</strong> before the package has been processed and handed over to our international logistics courier. Simply email <a href="mailto:support@pawora.com">support@pawora.com</a> with the subject <em>"Urgent Cancellation"</em> and your Order #.</li>
            <li><strong>After Dispatch:</strong> Once a package is in transit with the international carrier, it cannot be intercepted mid-route. In this case, simply follow our standard 30-day return process upon delivery.</li>
          </ul>

          <h4>🛡️ 6. How to Initiate a Return</h4>
          <p>Returning an item is straightforward and hassle-free:</p>
          <ul>
            <li><strong>Step 1:</strong> Email our Pet Happiness team at <a href="mailto:support@pawora.com">support@pawora.com</a> or message us through our <a href="/pages/contact">Contact Page</a> with your Order # and reason for return.</li>
            <li><strong>Step 2:</strong> Our support specialist will review your request within 24 hours and provide return instructions.</li>
            <li><strong>Step 3:</strong> Ensure the item is returned with its original packaging, included charging cables, and accessories.</li>
          </ul>

          <h4>💳 7. Refund Processing & Timelines</h4>
          <ul>
            <li>Once your return or cancellation is approved, our team initiates your refund within <strong>24 to 48 hours</strong>.</li>
            <li>Refunds are credited directly to your original payment method (Razorpay, UPI, credit/debit card, or bank account).</li>
            <li>Depending on your banking institution, funds typically reflect in your account within <strong>3 to 7 business days</strong>. A confirmation email and transaction receipt will be sent automatically.</li>
          </ul>

          <h4>🐾 8. Supervised Play & Pet Chewing Guidance</h4>
          <p>All PAWORA toys are crafted using non-toxic, pet-safe, BPA-free materials engineered to withstand vigorous pet interaction. However, no pet toy is 100% indestructible against relentless, aggressive chewing. We encourage pet parents to supervise initial play sessions to assess their pet’s play style. Accidental chewing damage or tear resulting from prolonged unsupervised chewing after weeks of play is not considered a manufacturing flaw, though our team is always happy to offer exclusive loyalty discounts on heavy-chewer replacement toys!</p>

          <h4>💬 9. Contact Our Pet Happiness Team</h4>
          <p>Need help with a return, sizing advice, or replacement? We are here to help your furry family members thrive:</p>
          <div style="background: #F8FBF8; padding: 14px 18px; border-radius: 12px; margin-top: 12px; border: 1px solid rgba(27, 51, 32, 0.08);">
            <p style="margin: 0 0 6px;"><strong>PAWORA Pet Happiness Care</strong></p>
            <p style="margin: 0 0 6px;">📧 Email: <a href="mailto:support@pawora.com">support@pawora.com</a></p>
            <p style="margin: 0 0 6px;">💬 Online Support: <a href="/pages/contact">PAWORA Contact Page</a></p>
            <p style="margin: 0; font-size: 13px; color: #5A7060;">⏱️ Response Time: Within 24 hours (Monday – Saturday, 9 AM – 7 PM IST)</p>
          </div>
        </div>
      `
    }
  };

  function openPolicy(type) {
    const data = policyData[type];
    if (!data) return;

    if (titleEl) titleEl.textContent = data.title;
    if (bodyEl) bodyEl.innerHTML = data.content;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePolicy() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const policyType = btn.dataset.policy;
      openPolicy(policyType);
    });
  });

  closeBtns.forEach(btn => btn.addEventListener('click', closePolicy));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closePolicy();
    }
  });
}

/* ==========================================================================
   12. EMOTIONAL BEFORE/AFTER TRANSFORMATION SLIDER
   ========================================================================== */
function initEmotionalSlider() {
  const section = document.getElementById('pawora-transformation');
  if (!section) return;

  const toggleBtns = section.querySelectorAll('.pawora-etoggle-btn');
  const cardBefore = document.getElementById('pawora-emotion-before');
  const cardAfter = document.getElementById('pawora-emotion-after');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      toggleBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const mode = this.dataset.mode;
      if (mode === 'before') {
        if (cardBefore) {
          cardBefore.classList.add('highlighted');
          cardBefore.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        if (cardAfter) cardAfter.classList.remove('highlighted');
      } else {
        if (cardAfter) {
          cardAfter.classList.add('highlighted');
          cardAfter.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        if (cardBefore) cardBefore.classList.remove('highlighted');
      }
    });
  });
}

/* ==========================================================================
   13. 3D CARD HOVER PHYSICS (MATRIX TILT & SPECULAR GLINT)
   ========================================================================== */
function init3DTilt() {
  const tiltElements = document.querySelectorAll('[data-3d-tilt]');
  if (!tiltElements.length) return;

  tiltElements.forEach(el => {
    let ticking = false;

    el.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          const rotateX = ((y - centerY) / centerY) * -9; // Max 9 deg
          const rotateY = ((x - centerX) / centerX) * 9;

          el.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
          ticking = false;
        });
        ticking = true;
      }
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ==========================================================================
   15. GAMIFIED LUCKY PAW SURPRISE GIFT, CONFETTI & COUNTDOWN
   ========================================================================== */
function initLuckyGiftAndUrgency() {
  const giftTrigger = document.getElementById('pawora-open-gift-btn');
  const giftModal = document.getElementById('pawora-gift-modal');
  const giftBackdrop = document.getElementById('pawora-gift-backdrop');
  const giftClose = document.getElementById('pawora-gift-close');
  const tapBox = document.getElementById('pawora-tap-box');
  const stage1 = document.getElementById('pawora-gift-stage-1');
  const stage2 = document.getElementById('pawora-gift-stage-2');
  const copyBtn = document.getElementById('pawora-copy-code-btn');
  const copyText = document.getElementById('pawora-copy-btn-text');
  const urgencyBar = document.getElementById('pawora-urgency-bar');
  const countdownVal = document.getElementById('pawora-countdown-val');
  const urgencyClose = document.getElementById('pawora-urgency-close');
  const exitModal = document.getElementById('pawora-exit-modal');
  const exitBackdrop = document.getElementById('pawora-exit-backdrop');
  const exitClose = document.getElementById('pawora-exit-close');
  const exitAccept = document.getElementById('pawora-exit-accept');
  const exitDismiss = document.getElementById('pawora-exit-dismiss');

  let countdownInterval = null;
  let remainingSeconds = 15 * 60; // 15 mins

  function openGiftModal() {
    if (giftModal) {
      giftModal.classList.add('active');
      giftModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeGiftModal() {
    if (giftModal) {
      giftModal.classList.remove('active');
      giftModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (giftTrigger) giftTrigger.addEventListener('click', openGiftModal);
  if (giftBackdrop) giftBackdrop.addEventListener('click', closeGiftModal);
  if (giftClose) giftClose.addEventListener('click', closeGiftModal);

  // Unboxing Interaction
  if (tapBox) {
    tapBox.addEventListener('click', () => {
      launchPaworaConfetti();

      if (stage1) stage1.style.display = 'none';
      if (stage2) {
        stage2.style.display = 'block';
      }

      startUrgencyTimer();

      const ping = document.querySelector('.pawora-floating-gift-ping');
      if (ping) ping.style.display = 'none';
    });
  }

  // Copy code to clipboard
  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('LOVEPET150').then(() => {
        copyText.textContent = '✓ Copied!';
        copyBtn.style.background = '#059669';
        setTimeout(() => {
          copyText.textContent = 'Copy Code 📋';
          copyBtn.style.background = '';
        }, 2000);
      }).catch(() => {
        copyText.textContent = 'Code: LOVEPET150';
      });
    });
  }

  // Timer runner
  function startUrgencyTimer() {
    if (urgencyBar) urgencyBar.style.display = 'block';
    if (countdownInterval) clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {
      if (remainingSeconds <= 0) {
        clearInterval(countdownInterval);
        if (countdownVal) countdownVal.textContent = '00:00';
        return;
      }
      remainingSeconds--;
      const mins = Math.floor(remainingSeconds / 60);
      const secs = remainingSeconds % 60;
      if (countdownVal) {
        countdownVal.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }, 1000);
  }

  if (urgencyClose && urgencyBar) {
    urgencyClose.addEventListener('click', () => {
      urgencyBar.style.display = 'none';
    });
  }

  // Confetti Particle Function
  function launchPaworaConfetti() {
    const cCanvas = document.getElementById('pawora-confetti-canvas');
    if (!cCanvas) return;
    const cCtx = cCanvas.getContext('2d');
    cCanvas.width = cCanvas.parentElement.offsetWidth || 400;
    cCanvas.height = cCanvas.parentElement.offsetHeight || 400;

    const colors = ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6', '#FCD34D'];
    const pieces = [];

    for (let i = 0; i < 70; i++) {
      pieces.push({
        x: cCanvas.width / 2,
        y: cCanvas.height / 2,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.7) * 16,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vr: (Math.random() - 0.5) * 10,
        alpha: 1
      });
    }

    function renderConfetti() {
      cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
      let alive = false;

      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.vx *= 0.98;
        p.rotation += p.vr;
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          alive = true;
          cCtx.save();
          cCtx.globalAlpha = Math.max(0, p.alpha);
          cCtx.translate(p.x, p.y);
          cCtx.rotate((p.rotation * Math.PI) / 180);
          cCtx.fillStyle = p.color;
          cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          cCtx.restore();
        }
      });

      if (alive) {
        requestAnimationFrame(renderConfetti);
      }
    }
    renderConfetti();
  }

  function closeExitModal() {
    if (exitModal) {
      exitModal.style.display = 'none';
      exitModal.setAttribute('aria-hidden', 'true');
    }
  }

  if (exitClose) exitClose.addEventListener('click', closeExitModal);
  if (exitBackdrop) exitBackdrop.addEventListener('click', closeExitModal);
  if (exitDismiss) exitDismiss.addEventListener('click', closeExitModal);
  if (exitAccept) {
    exitAccept.addEventListener('click', () => {
      closeExitModal();
      openGiftModal();
      if (stage1) stage1.style.display = 'none';
      if (stage2) stage2.style.display = 'block';
      startUrgencyTimer();
    });
  }
}



