$(function() {
  // jQueryを記述
  //  $("p").fadeOut(5000);

  $("p").fadeOut(function(){
    alert("フェードアウトしました");
  });

});