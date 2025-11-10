$(document).ready(function() {
    $("h1, h2, h3, h4, h5, h6, .h7, .h8, .h9, .h10").each(function(){
        $(this).data("index", 0x202020);
        $(this).css("user-select", "none");
    });

    setInterval(function(){
        $("h1, h2, h3, h4, h5, h6, .h7, .h8, .h9, .h10").each(function(){
            var idx = $(this).data("index");
            if(idx > 0xFFFFFF) idx = 0x202020;
            var hex = idx.toString(16).padStart(6, "0");
            var color = "#" + hex;
            $(this).css("color", color);
            $(this).data("index", idx + 1000);
        });
    }, 100);
});
