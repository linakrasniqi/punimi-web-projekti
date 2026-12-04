document.addEventListener("DOMContentLoaded",() => {
    const searchBox = document.querySelector(".search-box");
    const searchInput = document.querySelector(".search-box input");
    const searchButton = document.querySelector(".search-box button");
    const cartLink = document.querySelector(".cart-link");
    const arrivalsSection = document.querySelector(".arrivals-section");
    const productsGrid = document.querySelector(".products-grid");
    const perfumes = [
        {
            name:"Chanel Perfume Women",
            keywords :["chanel", "women","chanel women", "chanel perfume women"],
            price:"90€",
            oldPrice: "100€",
            image: "https://n.nordstrommedia.com/it/e873c00a-99ff-499a-8333-31794208de3b.jpeg"
        },
        {
             name:"Prada Perfume Women",
            keywords :["prada", "women","prada women", "prada perfume women", "paradoxe"],
            price:"110€",
            oldPrice:"130€",
            image: "https://www.prada-beauty.com/dw/image/v2/AAFM_PRD/on/demandware.static/-/Sites-prada-master-catalog/default/dw27cf9312/images/pdp/Womens%20-%20Packshots%20-2027/Paradoxe/MPL01610%20-%20Paradoxe%20EDP/Paradoxe_EDP_Packshot_90ml.webp?sw=1176&sh=1176&sm=cut&sfrm=jpg&q=70" 
        },
        {
              name:"Dior Perfume Women",
            keywords :["dior", "women","prada women", "dior perfume women"],
            price:"90€",
            oldPrice:"120€",
            image:"https://m.media-amazon.com/images/I/61zW7F0icpL._SX466_.jpg"
        },

        {
              name:" Yves Saint Laurent Perfume Women",
            keywords :["yves saint laurent", "ysl","women", "yves saint laurent perfume women"],
            price:"135€",
            oldPrice:"150€",
            image:"https://n.nordstrommedia.com/it/2294eb03-c292-43a8-addb-1d143eced8dc.jpeg?h=368&w=240&dpr=2"
        },
        
        {
              name:" Gucci Perfume Man",
            keywords :["gucci","man", "men", "gucci man", "gucci perfume man"],
            price:"135€",
            oldPrice:"150€",
            image:"https://cdn.media.amplience.net/i/frasersdev/75255469_o_a5?fmt=auto&upscale=true&w=450&h=450&v=20260930160020&sm=scaleFit&$h-ttl$"
        },
         
           {
              name:"Chanel Perfume Man",
            keywords :["chanel","man", "men", "chanel man", "bleu de chanel","chanel perfume man"],
            price:"100€",
            oldPrice:"115€",
            image:"https://static3.sabinacdn.com/77888/bleu-de-chanel-parfum-vaporizer.jpg" 
    },

    {
              name:"Prada Perfume Man",
            keywords :["prada","man", "men", "prada man","prada perfume man"],
            price:"120€",
            oldPrice:"160€",
            image:"https://hrd-live.cdn.scayle.cloud/images/1b5d7c92d9cc88b16abfdd8daf6220d8.jpg?brightness=1&width=922&height=1230&quality=75&bg=ffffff" 
    },

     {
              name:"Dior Perfume",
            keywords :["dior","man", "men", "dior man","dior perfume","sauvage"],
            price:"110€",
            oldPrice:"150€",
            image:"https://media.ulta.com/i/ulta/2631676cm_alt07?w=800&h=800&fmt=auto"
    },

    
     {
              name:"Yves Saint Laurent Perfume Man",
            keywords :["yves saint laurent", "ysl", "man", "men", "ysl man","yves saint laurent perfume man"],
            price:"110€",
            oldPrice:"150€",
            image:"https://www.giftexpress.com/media/magefan_blog/5-Luxury-Perfumes-That-Make-You-Feel-Like-the-Main-Character.jpg"
    },

    ];
  });