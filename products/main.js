    async function basicFetch() {
      const output = document.getElementById("basicOutput");
      output.innerHTML = "Loading...";
      try {
        console.log("Hello from our first try-catch block in the fetch API session");

        const response = await fetch("https://dummyjson.com/products")
          .then(res => res.json());

        console.log(response);
        console.log(response.products);

       
        let html = `<div class="success">Request Successful! Found ${response.products.length} products</div>`;

        response.products.forEach(product => {
          html += `
            <div class="product-card">
              <img src="${product.thumbnail}" alt="${product.title}">
              <h3>${product.title}</h3>
              <p class="price">$${product.price}</p>
            </div>
         ` ;
        });

        output.innerHTML = html;

      } catch (err) {
        console.log(err);
        output.innerHTML = `<p style="color:red;">Error loading products</p>`;
      }
    }

    basicFetch();
