(function (Backdrop, $, undefined) {
    Backdrop.behaviors.colorfieldSync = {
        attach: function (context) {
            $('.colorfield-row', context).once('colorfield-sync').each(function () {
                var $row = $(this);
                var $t = $row.find('.colorfield-input');
                var $p = $row.find('.colorfield-picker');
                if (!$t.length || !$p.length) {
                    return;
                }
                var setPicker = function (val) {
                    if (val) {
                        $p.val(val);
                    }
                };
                var setText = function (val) {
                    $t.val(val);
                };
                $t.on('input change', function () {
                    var v = $(this).val();
                    if (/^(#?[0-9a-fA-F]{3}|#?[0-9a-fA-F]{6})$/.test(v)) {
                        if (v.charAt(0) !== '#') {
                            v = '#' + v;
                        }
                        setPicker(v);
                    }
                });
                $p.on('input change', function () {
                    var v = $(this).val();
                    if (v) {
                        setText(v);
                    }
                });
                if ($t.val()) {
                    setPicker($t.val());
                }
            });
        }
    };
})(Backdrop, jQuery);
