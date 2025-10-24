$(document).ready(function() {
    //task 0
    console.log("jQuery is ready!");

    //task 1
    $("#title").text("jQuery assignment");
    $(".text").html("<strong>First task</strong>");
    $("div:first").html("<em>This text was changed dynamically using jQery</em>");

    $("#title").css({
        "color": "blue",
        "font-size": "30px"
    });
    $(".text").css({
        "font-style": "italic",
        "font-size": "20px"
    });
    $("div:first").css("margin", "25px");

    //task 2
    $("#hide").click(function(){
        $("#hide-show-text").hide();
    })
    $("#show").click(function(){
        $("#hide-show-text").show();
    })
    $("#toggle").click(function(){
        $("#hide-show-text").toggle();
    })

    //task3
    $("#fade-in").click(function(){
        $("#fade-img").fadeIn();
    })
    $("#fade-out").click(function(){
        $("#fade-img").fadeOut();
    })
    $("#fade-toggle").click(function(){
        $("#fade-img").fadeToggle();
    })

    //task 4
    $("#slide-down").click(function(){
        $("#slide-panel").slideDown();
    })
    $("#slide-up").click(function(){
        $("#slide-panel").slideUp();
    })
    $("#slide-toggle").click(function(){
        $("#slide-panel").slideToggle();
    })

    //task 5
    let cnt = 1;
    $("#add-item").click(function(){
        $("#item-list").append("<li>Item" + cnt + "</li>");
        cnt++;
    });
    $("#remove-item").click(function(){
        $("#item-list li:last").remove();
    });
    $("#prepend-item").click(function(){
        $("#item-list").prepend("<li>Item" + cnt + "</li>");
        cnt++;
    });

    //task 6
    $("#change-src").click(function(){
        $("#change-img").attr("src", "image-two.jpeg");
    });
    $("#change-href").click(function(){
        $("#change-link").attr("href", "https://chatgpt.com/");
        $("#change-link").text("Chat gpt");
    });

    //task 7
    $("#name").on("input", function(){
        let nameValue = $(this).val();
        $("#display-name").text(nameValue);
    });
    $("#email").on("input", function(){
        let emailValue = $(this).val();
        $("#display-email").text(emailValue);
    });

    //task 8
    $("#basic-animation").click(function(){
        $(".div1").animate({
            left: '250px',
            height: '150px',
            width: '150px'
        });
    }); 

    //task 9
    $("#seq-animation").click(function(){
        $(".div2").animate({ left: "+=250px"}, 800)
                  .animate({ top: "+=70px"}, 800)
                  .animate({ width: "40px", height: "40px"}, 800)
                  .animate({ left: "0px", top: "0px", width: "80px", height: "80px"}, 1200);
    }); 

    //task 10
    $("#comb-animation").click(function(){
        $(".div3").animate({
            left: '250px',
            height: '150px',
            width: '150px', 
            opacity: 0.2
        });
    }); 

    //task 11
    $("#bounce").click(function() {
        let ball = $("#ball");
        
        function moveRight() {
            ball.animate({ left: "+=1350px", top: "+=100px" }, 1500, "swing", moveLeft);
        }
        function moveLeft() {
            ball.animate({ left: "-=1350px", top: "-=100px" }, 1500, "swing", moveRight);
        }
        moveRight();

    });
});
