const products = [
      {
        id: 1,
        name: "Laptop Dell 15 DC15250 ",
        price: 25490000,
        image: "https://cdn.tgdd.vn/Products/Images/44/340562/Slider/dell-15-dc15250-i7-dc5i7748w1-slider-1-fix-1020x571.jpg"
      },
      {
        id: 2,
        name: "iPhone 18 Pro Max 2 TB",
        price: 80990000,
        image: "https://cdnv2-tmdt.tgdd.vn/mwgvn/dmx/Product/Image/desk-logoFirstScreen-model1-tgdd-kmmhd.png"
      },
      {
        id: 3,
        name: "Tai nghe Chụp Tai Gaming JBL Quantum QTUM120",
        price: 1290000,
        image: "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/369761/tai-nghe-bluetooth-chup-tai-gaming-jbl-quantum-qtum120-den-1-639209325286520339.jpg"
      },
      {
        id: 4,
        name: "Máy tính bảng iPad A16 WiFi 128GB",
        price: 12290000,
        image: "https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/522/335308/ipad-a16-wifi-vang-0-639178070869873797.jpg"
      }
    ];

    let cart = [];


    const formatPrice = (price, currency = "VND") => {
      if (currency === "VND") {
        return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
      }

      return `${price} ${currency}`;
    };


    const calculateTotal = (...items) => {
      return items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
    };


    const renderProducts = () => {
      const productList = document.querySelector("#productList");

      productList.innerHTML = products.map(
        ({ id, name, price, image }) => `
          <article class="product-card">
            <img src="${image}" alt="${name}" />
            <div class="product-info">
              <h3>${name}</h3>
              <p class="price">${formatPrice(price)}</p>
              <button data-id="${id}" class="add-btn">
                Thêm vào giỏ
              </button>
            </div>
          </article>
        `
      ).join("");
    };

    const renderCart = () => {
      const cartList = document.querySelector("#cartList");
      const cartTotal = document.querySelector("#cartTotal");

      if (cart.length === 0) {
        cartList.innerHTML = "<p>Giỏ hàng đang trống.</p>";
        cartTotal.textContent = formatPrice(0);
        return;
      }

      cartList.innerHTML = cart.map(
        ({ id, name, price, quantity }) => `
          <div class="cart-item">
            <span>
              ${name} x ${quantity}
              - ${formatPrice(price * quantity)}
            </span>
            <button class="remove-btn" data-id="${id}">
              Xóa
            </button>
          </div>
        `
      ).join("");

      cartTotal.textContent = formatPrice(calculateTotal(...cart));
    };

    const addToCart = (product) => {
      const existingItem = cart.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        const { id, name, price } = product;

        const cartItem = {
          id,
          name,
          price,
          quantity: 1
        };

        cart.push(cartItem);
      }

      renderCart();
    };

    // Arrow function xử lý sự kiện thêm sản phẩm
    document.querySelector("#productList").addEventListener("click", (event) => {
      if (!event.target.classList.contains("add-btn")) return;

      const productId = Number(event.target.dataset.id);
      const product = products.find(({ id }) => id === productId);

      addToCart(product);
    });

    // Arrow function xử lý sự kiện xóa sản phẩm
    document.querySelector("#cartList").addEventListener("click", (event) => {
      if (!event.target.classList.contains("remove-btn")) return;

      const productId = Number(event.target.dataset.id);
      cart = cart.filter(({ id }) => id !== productId);

      renderCart();
    });

    // Promise .then/.catch mô phỏng gọi API đặt hàng
    const submitOrder = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (cart.length > 0) {
            resolve("Đặt hàng thành công!");
          } else {
            reject(new Error("Giỏ hàng đang trống."));
          }
        }, 1000);
      });
    };

    document.querySelector("#checkoutBtn").addEventListener("click", () => {
      const message = document.querySelector("#message");
      message.textContent = "Đang xử lý đơn hàng...";

      submitOrder()
        .then((result) => {
          message.textContent = result;
          cart = [];
          renderCart();
        })
        .catch((error) => {
          message.textContent = error.message;
        });
    });

    renderProducts();
    renderCart();