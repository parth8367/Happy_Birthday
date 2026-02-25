$(window).load(function () {
  $(".loading").fadeOut("fast");
  $(".container").fadeIn("fast");
});

$("document").ready(function () {
  var vw;

  // ✅ Helper: Show celebration section (added in index.html)
  function showCelebration() {
    $(".celebration").fadeIn(1500);
    $("html, body").animate(
      {
        scrollTop: $(document).height(),
      },
      1500
    );
  }

  $(window).resize(function () {
    vw = $(window).width() / 2;

    // ✅ STOP only balloons that exist (we now use b1..b6 for MUSKAN)
    $("#b1,#b2,#b3,#b4,#b5,#b6").stop();

    // ✅ When "Happy Birthday" is clicked, IDs become b11..b66
    $("#b11").animate({ top: 240, left: vw - 300 }, 500);
    $("#b22").animate({ top: 240, left: vw - 200 }, 500);
    $("#b33").animate({ top: 240, left: vw - 100 }, 500);
    $("#b44").animate({ top: 240, left: vw + 0 }, 500);
    $("#b55").animate({ top: 240, left: vw + 100 }, 500);
    $("#b66").animate({ top: 240, left: vw + 200 }, 500);
  });

  $("#turn_on").click(function () {
    $("#bulb_yellow").addClass("bulb-glow-yellow");
    $("#bulb_red").addClass("bulb-glow-red");
    $("#bulb_blue").addClass("bulb-glow-blue");
    $("#bulb_green").addClass("bulb-glow-green");
    $("#bulb_pink").addClass("bulb-glow-pink");
    $("#bulb_orange").addClass("bulb-glow-orange");
    $("body").addClass("peach");

    $(this)
      .fadeOut("slow")
      .delay(5000)
      .promise()
      .done(function () {
        $("#play").fadeIn("slow");
      });
  });

  $("#play").click(function () {
    var audio = $(".song")[0];
    audio.play();

    $("#bulb_yellow").addClass("bulb-glow-yellow-after");
    $("#bulb_red").addClass("bulb-glow-red-after");
    $("#bulb_blue").addClass("bulb-glow-blue-after");
    $("#bulb_green").addClass("bulb-glow-green-after");
    $("#bulb_pink").addClass("bulb-glow-pink-after");
    $("#bulb_orange").addClass("bulb-glow-orange-after");

    // NOTE: original has typo backgroud-color. Keeping as-is won't break much.
    $("body").css("backgroud-color", "#FFF");
    $("body").addClass("peach-after");

    $(this)
      .fadeOut("slow")
      .delay(6000)
      .promise()
      .done(function () {
        $("#bannar_coming").fadeIn("slow");
      });
  });

  $("#bannar_coming").click(function () {
    $(".bannar").addClass("bannar-come");

    $(this)
      .fadeOut("slow")
      .delay(6000)
      .promise()
      .done(function () {
        $("#balloons_flying").fadeIn("slow");
      });
  });

  // ✅ Balloon loops (updated: only b1..b6 for MUSKAN)
  function loopOne() {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $("#b1").animate({ left: randleft, bottom: randtop }, 10000, function () {
      loopOne();
    });
  }
  function loopTwo() {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $("#b2").animate({ left: randleft, bottom: randtop }, 10000, function () {
      loopTwo();
    });
  }
  function loopThree() {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $("#b3").animate({ left: randleft, bottom: randtop }, 10000, function () {
      loopThree();
    });
  }
  function loopFour() {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $("#b4").animate({ left: randleft, bottom: randtop }, 10000, function () {
      loopFour();
    });
  }
  function loopFive() {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $("#b5").animate({ left: randleft, bottom: randtop }, 10000, function () {
      loopFive();
    });
  }
  function loopSix() {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $("#b6").animate({ left: randleft, bottom: randtop }, 10000, function () {
      loopSix();
    });
  }

  $("#balloons_flying").click(function () {
    $(".balloon-border").animate({ top: -500 }, 8000);

    $("#b1,#b4,#b5").addClass("balloons-rotate-behaviour-one");
    $("#b2,#b3,#b6").addClass("balloons-rotate-behaviour-two");

    loopOne();
    loopTwo();
    loopThree();
    loopFour();
    loopFive();
    loopSix();

    $(this)
      .fadeOut("slow")
      .delay(5000)
      .promise()
      .done(function () {
        $("#cake_fadein").fadeIn("slow");
      });
  });

  $("#cake_fadein").click(function () {
    $(".cake").fadeIn("slow");

    $(this)
      .fadeOut("slow")
      .delay(3000)
      .promise()
      .done(function () {
        $("#light_candle").fadeIn("slow");
      });
  });

  $("#light_candle").click(function () {
    $(".fuego").fadeIn("slow");

    $(this)
      .fadeOut("slow")
      .promise()
      .done(function () {
        $("#wish_message").fadeIn("slow");
      });
  });

  $("#wish_message").click(function () {
    vw = $(window).width() / 2;

    // ✅ Stop balloons that exist
    $("#b1,#b2,#b3,#b4,#b5,#b6").stop();

    // ✅ Rename IDs to b11..b66 for final alignment
    $("#b1").attr("id", "b11");
    $("#b2").attr("id", "b22");
    $("#b3").attr("id", "b33");
    $("#b4").attr("id", "b44");
    $("#b5").attr("id", "b55");
    $("#b6").attr("id", "b66");

    // ✅ Center them nicely for 6 letters
    $("#b11").animate({ top: 240, left: vw - 300 }, 500);
    $("#b22").animate({ top: 240, left: vw - 200 }, 500);
    $("#b33").animate({ top: 240, left: vw - 100 }, 500);
    $("#b44").animate({ top: 240, left: vw + 0 }, 500);
    $("#b55").animate({ top: 240, left: vw + 100 }, 500);
    $("#b66").animate({ top: 240, left: vw + 200 }, 500);

    $(".balloons").css("opacity", "0.9");
    $(".balloons h2").fadeIn(3000);

    $(this)
      .fadeOut("slow")
      .delay(3000)
      .promise()
      .done(function () {
        $("#story").fadeIn("slow");
      });
  });

  $("#story").click(function () {
    $(this).fadeOut("slow");

    $(".cake")
      .fadeOut("fast")
      .promise()
      .done(function () {
        $(".message").fadeIn("slow");
      });

    // ✅ FIX: automatically detect message length instead of hardcoded 50
    var total = $(".message p").length;

    function msgLoop(i) {
      // start from 1 (because nth-child(0) is invalid)
      if (i === 0) i = 1;

      $(".message p:nth-child(" + i + ")")
        .fadeOut(1500)
        .delay(1500)
        .promise()
        .done(function () {
          i = i + 1;

          // ✅ End of messages -> show celebration
          if (i > total) {
            showCelebration();
            $(".cake").fadeIn("fast");
            return;
          }

          $(".message p:nth-child(" + i + ")").fadeIn(1500).delay(2500);
          msgLoop(i);
        });
    }

    // ✅ Ensure first line is visible then loop from it
    $(".message p").hide();
    $(".message p:nth-child(1)").show();
    msgLoop(1);
  });
});

// alert('hello');