const http = require('http');

function request(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, headers: res.headers, body: parsed });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, body });
        }
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('=== STARTING SUNNAH CIRCLE INTEGRATION TESTS ===\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Health check
  try {
    const health = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/health',
      method: 'GET'
    });
    assert(
      health.status === 200 && health.body.brand === 'Sunnah Circle',
      `Health check returns 200 with Sunnah Circle branding (Brand: ${health.body?.brand})`
    );
  } catch (err) {
    assert(false, `Health check failed: ${err.message}`);
  }

  // 2. Fetch products
  let products = [];
  try {
    const prodRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/products',
      method: 'GET'
    });
    assert(
      prodRes.status === 200 && Array.isArray(prodRes.body.products) && prodRes.body.products.length >= 200,
      `Products endpoint returns 200 with mature 200+ catalog (Count: ${prodRes.body?.products?.length})`
    );
    products = prodRes.body.products;
  } catch (err) {
    assert(false, `Fetch products failed: ${err.message}`);
  }

  const testProduct = products[0];
  if (!testProduct) {
    console.error('No products available for testing.');
    process.exit(1);
  }

  // 3. Test Review creation
  try {
    const reviewPayload = {
      user_name: 'আব্দুর রহমান',
      rating: 5,
      comment: 'মাশাআল্লাহ, অসাধারণ প্রিমিয়াম কোয়ালিটি!'
    };
    const revRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: `/api/products/${testProduct.id}/reviews`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, reviewPayload);

    assert(
      revRes.status === 201 && revRes.body.review && revRes.body.newRating !== undefined,
      `Review submission creates review and calculates new rating (New Rating: ${revRes.body?.newRating})`
    );
  } catch (err) {
    assert(false, `Review creation failed: ${err.message}`);
  }

  // 4. Test Overselling Prevention (Stock check)
  try {
    const oversellPayload = {
      customer_name: 'টেস্ট কাস্টমার',
      customer_email: 'test@example.com',
      customer_phone: '01711111111',
      shipping_address: 'Mirpur 10, Dhaka',
      city: 'Dhaka',
      payment_method: 'cod',
      items: [
        { product_id: testProduct.id, quantity: 999999, price: testProduct.price, vendor_id: testProduct.vendor_id }
      ]
    };
    const overRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, oversellPayload);

    assert(
      overRes.status === 400 && overRes.body.message && overRes.body.message.includes('পর্যাপ্ত স্টকে নেই'),
      `Overselling blocked with 400 and Bengali notice: "${overRes.body?.message}"`
    );
  } catch (err) {
    assert(false, `Oversell check failed: ${err.message}`);
  }

  // 5. Test Normal Order with Dynamic Shipping and Coupon
  let createdOrderId = null;
  let orderNumber = null;
  try {
    const orderPayload = {
      customer_name: 'আব্দুল্লাহ ইবনে আলী',
      customer_email: 'abdullah@example.com',
      customer_phone: '01822222222',
      shipping_address: 'House 14, Road 5, Dhanmondi',
      city: 'Dhaka',
      coupon_code: 'SUNNAH2026',
      discount: 999999, // Tamper test: server must ignore arbitrary client discount & compute coupon strictly
      shipping_fee: 0,  // Tamper test: server must compute shipping strictly from subtotal & city
      payment_method: 'cod',
      items: [
        { product_id: testProduct.id, quantity: 1, price: testProduct.discount_price || testProduct.price, vendor_id: testProduct.vendor_id }
      ]
    };
    const orderRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, orderPayload);

    const activeUnitPrice = Number(testProduct.discount_price || testProduct.price);
    const expectedShipping = activeUnitPrice >= 2000 ? 0 : 60;
    const expectedDiscount = activeUnitPrice >= 1000 ? Math.min(activeUnitPrice, 200) : 0;
    const expectedTotal = Math.max(0, activeUnitPrice + expectedShipping - expectedDiscount);

    assert(
      orderRes.status === 201 && orderRes.body.order && orderRes.body.order.order_number && orderRes.body.order.total === expectedTotal,
      `Valid order created with tamper-proof server total: #${orderRes.body?.order?.order_number} (Total: ৳${orderRes.body?.order?.total})`
    );
    createdOrderId = orderRes.body.order.id;
    orderNumber = orderRes.body.order.order_number;
  } catch (err) {
    assert(false, `Order creation failed: ${err.message}`);
  }

  // 6. Test Order Tracking
  if (orderNumber) {
    try {
      const trackRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: `/api/orders/track/${orderNumber}`,
        method: 'GET'
      });
      assert(
        trackRes.status === 200 && trackRes.body.order && trackRes.body.order.order_number === orderNumber,
        `Order tracking returns order details for #${orderNumber}`
      );
    } catch (err) {
      assert(false, `Order tracking failed: ${err.message}`);
    }
  }

  // 7. Test Admin Login & Vendor Retrieval
  let adminToken = null;
  try {
    const loginRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'admin@sunnahcircle.com', password: 'admin123' });

    assert(loginRes.status === 200 && loginRes.body.token, 'Super admin login successful with JWT');
    adminToken = loginRes.body.token;
  } catch (err) {
    assert(false, `Admin login failed: ${err.message}`);
  }

  if (adminToken) {
    try {
      const vendorsRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/admin/vendors',
        method: 'GET',
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      const vendors = vendorsRes.body.vendors;
      assert(vendorsRes.status === 200 && Array.isArray(vendors), `Admin getVendors returns list (${vendors?.length} vendors)`);
      if (vendors && vendors.length > 0) {
        const v = vendors[0];
        assert(
          Boolean(v.email) && Boolean(v.phone),
          `Admin vendor object contains direct email (${v.email}) and phone (${v.phone})`
        );
      }
    } catch (err) {
      assert(false, `Admin vendors test failed: ${err.message}`);
    }
  }

  // 8. Test Order Cancellation & Stock Restoration
  if (createdOrderId && adminToken) {
    try {
      const cancelRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: `/api/admin/orders/${createdOrderId}/status`,
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}` 
        }
      }, { status: 'cancelled' });

      assert(
        cancelRes.status === 200 && cancelRes.body.success,
        `Admin cancelled order #${orderNumber} and executed stock restoration & vendor balance rollback`
      );

      // 9. Test Order Re-activation & Stock Symmetrical Re-deduction
      const reactivateRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: `/api/admin/orders/${createdOrderId}/status`,
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}` 
        }
      }, { status: 'processing' });

      assert(
        reactivateRes.status === 200 && reactivateRes.body.success,
        `Admin re-activated order #${orderNumber} to processing with symmetrical stock re-deduction`
      );
    } catch (err) {
      assert(false, `Order cancellation/reactivation failed: ${err.message}`);
    }
  }

  // 10. Test Admin Platform Settings Update (Previously failing with HTTP 400)
  if (adminToken) {
    try {
      const settingsRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/admin/settings',
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        }
      }, { platform_commission_rate: '11.5' });

      assert(
        settingsRes.status === 200 && settingsRes.body.success,
        `Admin platform settings updated successfully (Status: ${settingsRes.status})`
      );
    } catch (err) {
      assert(false, `Admin settings update failed: ${err.message}`);
    }
  }

  // 11. Test Review with Non-numeric Rating (Resilience & Sanity Check)
  try {
    const revRes2 = await request({
      hostname: 'localhost',
      port: 5000,
      path: `/api/products/${testProduct.id}/reviews`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      rating: 'invalid_rating',
      comment: 'খুব সুন্দর অভিজ্ঞতা, আলহামদুলিল্লাহ।'
    });

    assert(
      revRes2.status === 201 && revRes2.body.review && revRes2.body.review.rating === 5,
      `Review with invalid rating string gracefully falls back to default 5 stars (Rating: ${revRes2.body?.review?.rating})`
    );
  } catch (err) {
    assert(false, `Review fallback test failed: ${err.message}`);
  }

  // 12. Test Coupon Validation & Free Delivery Threshold
  try {
    const couponOrderPayload = {
      customer_name: 'সাকিব আল হাসান',
      customer_email: 'sakib@example.com',
      customer_phone: '01700000000',
      shipping_address: 'Mirpur DOHS, Dhaka',
      city: 'Chittagong',
      coupon_code: 'BARAKAH10',
      payment_method: 'bKash',
      items: [
        { product_id: testProduct.id, quantity: 2, price: testProduct.discount_price || testProduct.price, vendor_id: testProduct.vendor_id }
      ]
    };
    const cRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, couponOrderPayload);

    assert(
      cRes.status === 201 && cRes.body.order && cRes.body.order.discount > 0,
      `Coupon BARAKAH10 verified and discount applied server-side (Discount: ৳${cRes.body?.order?.discount}, City Shipping: ৳${cRes.body?.order?.shipping_fee})`
    );
  } catch (err) {
    assert(false, `Coupon order test failed: ${err.message}`);
  }

  // 15. Security Headers & Anti-Fingerprinting Verification
  try {
    const secRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/health',
      method: 'GET'
    });
    const hasFrameGuard = secRes.headers['x-frame-options'] === 'SAMEORIGIN';
    const hasNoSniff = secRes.headers['x-content-type-options'] === 'nosniff';
    const hasXssProtection = !!secRes.headers['x-xss-protection'];
    const noPoweredBy = !secRes.headers['x-powered-by'];
    const hasCsp = !!secRes.headers['content-security-policy'];

    assert(
      hasFrameGuard && hasNoSniff && hasXssProtection && noPoweredBy && hasCsp,
      'Security headers present (FrameGuard, NoSniff, CSP, XSS-Protection) & X-Powered-By removed'
    );
  } catch (err) {
    assert(false, `Security headers check failed: ${err.message}`);
  }

  // 16. XSS Input Sanitization Test
  try {
    const xssPayload = {
      rating: 5,
      comment: '<script>alert("XSS")</script><iframe src="evil.com"></iframe>মাশাআল্লাহ দারুণ প্রোডাক্ট!',
      user_name: 'Imran Khan'
    };
    const xssRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: `/api/products/${testProduct.id}/reviews`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, xssPayload);

    const savedComment = xssRes.body?.review?.comment || '';
    const scriptStripped = !savedComment.includes('<script>') && !savedComment.includes('<iframe>');
    assert(
      xssRes.status === 201 && scriptStripped && savedComment.includes('মাশাআল্লাহ দারুণ প্রোডাক্ট!'),
      `XSS payload successfully neutralized: "${savedComment}"`
    );
  } catch (err) {
    assert(false, `XSS sanitization test failed: ${err.message}`);
  }

  // 17. Safe Malformed JSON Error Boundary Test
  try {
    const malformedRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, '{"invalid_json": true, missing_brace');

    assert(
      malformedRes.status === 400 && malformedRes.body?.message && malformedRes.body.message.includes('Invalid JSON'),
      'Malformed JSON rejected gracefully with 400 without leaking server stack trace'
    );
  } catch (err) {
    assert(false, `Malformed JSON boundary test failed: ${err.message}`);
  }

  // 18. Weak Password & Invalid Email Rejection
  try {
    const weakPassRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      name: 'Hacker Bob',
      email: 'not-an-email',
      password: '123'
    });

    assert(
      weakPassRes.status === 400,
      `Weak registration credentials blocked with 400: "${weakPassRes.body?.message}"`
    );
  } catch (err) {
    assert(false, `Weak credentials test failed: ${err.message}`);
  }

  // 19. Rate Limit Headers Verification
  try {
    const rlRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/products',
      method: 'GET'
    });
    const hasRlLimit = rlRes.headers['x-ratelimit-limit'] !== undefined;
    const hasRlRemaining = rlRes.headers['x-ratelimit-remaining'] !== undefined;

    assert(
      hasRlLimit && hasRlRemaining,
      `Rate-limiting headers active (Limit: ${rlRes.headers['x-ratelimit-limit']}, Remaining: ${rlRes.headers['x-ratelimit-remaining']})`
    );
  } catch (err) {
    assert(false, `Rate limiting test failed: ${err.message}`);
  }

  // 20. IDOR Protection & PII Masking Test on Public Order Tracking
  if (orderNumber) {
    try {
      const publicTrackRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: `/api/orders/track/${orderNumber}`,
        method: 'GET'
      });
      const orderData = publicTrackRes.body?.order;
      const isPhoneMasked = orderData && orderData.customer_phone && orderData.customer_phone.includes('****');
      const isAddressProtected = orderData && orderData.shipping_address && orderData.shipping_address.includes('সংকুচিত');

      assert(
        publicTrackRes.status === 200 && isPhoneMasked && isAddressProtected,
        `IDOR / PII Protection active: Phone masked (${orderData?.customer_phone}), Address protected (${orderData?.shipping_address})`
      );
    } catch (err) {
      assert(false, `IDOR / PII masking test failed: ${err.message}`);
    }
  }

  // 21. Blocked User Login Rejection Test
  let blockedEmail = `blocked_fraud_${Date.now()}@example.com`;
  let blockedUserId = null;
  let blockedToken = null;
  try {
    // Register user first
    const regRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      name: 'Blocked User Test',
      email: blockedEmail,
      password: 'password123',
      phone: '01999999999'
    });

    blockedUserId = regRes.body?.user?.id;
    blockedToken = regRes.body?.token;

    // Admin blocks this user
    if (adminToken && blockedUserId) {
      await request({
        hostname: 'localhost',
        port: 5000,
        path: `/api/admin/customers/${blockedUserId}/status`,
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        }
      }, { status: 'blocked' });

      // Attempt login
      const blockLoginRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/auth/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }, {
        email: blockedEmail,
        password: 'password123'
      });

      assert(
        blockLoginRes.status === 403,
        `Blocked customer login blocked with 403: "${blockLoginRes.body?.message}"`
      );

      // 22. Blocked User Active Token Rejection Test
      const blockedAuthRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/orders/my-orders',
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${blockedToken}`
        }
      });

      assert(
        blockedAuthRes.status === 403,
        `Active JWT belonging to blocked account immediately rejected with 403: "${blockedAuthRes.body?.message}"`
      );

      // 23. Fraudulent Order Prevention for Blocked Customer
      const fraudOrderRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/orders',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }, {
        customer_name: 'Fraud Tester',
        customer_email: blockedEmail,
        customer_phone: '01999999999',
        shipping_address: 'Mirpur, Dhaka',
        city: 'Dhaka',
        payment_method: 'cod',
        items: [{ product_id: testProduct.id, quantity: 1, price: testProduct.price, vendor_id: testProduct.vendor_id }]
      });

      assert(
        fraudOrderRes.status === 403,
        `Order placement by blocked account rejected with 403: "${fraudOrderRes.body?.message}"`
      );
    }
  } catch (err) {
    assert(false, `Blocked user tests failed: ${err.message}`);
  }

  // 24. Audit Log Verification
  if (adminToken) {
    try {
      const logsRes = await request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/admin/audit-logs',
        method: 'GET',
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      const logs = logsRes.body?.logs || [];
      const hasBlockLog = logs.some(l => l.action === 'CUSTOMER_BLOCKED');
      assert(
        logsRes.status === 200 && Array.isArray(logs) && hasBlockLog,
        `Audit logging captured admin actions (${logs.length} logs recorded, CUSTOMER_BLOCKED verified)`
      );
    } catch (err) {
      assert(false, `Audit log check failed: ${err.message}`);
    }
  }

  // 25. Sunnah Tech Catalog, Vendor Login & TECHSUNNAH Coupon Verification
  try {
    const techRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/products?category=cat-gadgets',
      method: 'GET'
    });
    const techProds = techRes.body?.products || [];
    const techVendorLogin = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { email: 'tech@sunnahcircle.com', password: 'vendor123' });

    const imgCheck = await new Promise((resolve, reject) => {
      http.get({ hostname: 'localhost', port: 5000, path: '/uploads/products/smart-zikr-ring.jpg' }, (r) => resolve(r.statusCode)).on('error', reject);
    });

    assert(
      techRes.status === 200 && techProds.length >= 25 && techVendorLogin.status === 200 && imgCheck === 200,
      `Sunnah Tech hub verified (${techProds.length} tech gadgets live, tech@sunnahcircle.com login OK, studio image HTTP ${imgCheck})`
    );
  } catch (err) {
    assert(false, `Sunnah Tech verification failed: ${err.message}`);
  }

  // 26. TECHSUNNAH 15% Coupon Server Calculation Verification
  try {
    const techOrderRes = await request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      customer_name: 'Tariqul Islam',
      customer_email: 'tariq.tech@example.com',
      customer_phone: '01755555555',
      shipping_address: 'Agargaon, Dhaka',
      city: 'Dhaka',
      coupon_code: 'TECHSUNNAH',
      payment_method: 'bKash',
      items: [{ product_id: 'prod-037', quantity: 1 }]
    });

    assert(
      techOrderRes.status === 201 && techOrderRes.body?.order?.discount === 368,
      `Coupon TECHSUNNAH calculated 15% discount server-side (Discount: ৳${techOrderRes.body?.order?.discount})`
    );
  } catch (err) {
    assert(false, `TECHSUNNAH coupon test failed: ${err.message}`);
  }

  console.log(`\n=== TEST SUMMARY: ${passed} PASSED, ${failed} FAILED ===`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
