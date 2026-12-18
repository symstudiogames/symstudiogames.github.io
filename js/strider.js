$(document).ready(function(){
    "use strict";
    $('#hamburger').on("click", function(){
        $(this).toggleClass('open');
    });

    // smooth scroll to anchors on the same page
    $('a[href*=\\#]:not([href=\\#])').on('click', function() {
        if (location.pathname.replace(/^\//,'') === this.pathname.replace(/^\//,'') && location.hostname === this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) +']');
            if (target.length) {
                $('html,body').animate({ scrollTop: target.offset().top - 100 }, 1000);
                return false;
            }
        }
    });

    var bLazy = new Blazy();

    var $animation_elements = $('.animation-element');
    var $window = $(window);
    function check_if_in_view() {
        var window_top_position = $window.scrollTop();
        var window_bottom_position = window_top_position + $window.height();
        $.each($animation_elements, function() {
            var $element = $(this);
            var element_top_position = $element.offset().top + 150;
            var element_bottom_position = element_top_position + $element.outerHeight();
            if (element_bottom_position >= window_top_position && element_top_position <= window_bottom_position) {
                $element.addClass('in-view');
            }
        });
    }
    $window.on('scroll resize', check_if_in_view);
    $window.trigger('scroll');
});

window.onload = function() {
    $('#progress').animate({ width:'100%'}, 300, function() {
        $('#loader-wrapper').addClass('loaded');
    });
};
