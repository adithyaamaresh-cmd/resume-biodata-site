
$(function () {
    const THEME_KEY = 'resume_biodata_theme';
    const BIODATA_KEY = 'adithya_biodata_fields_v1';

    // Keep footer year current
    $('#currentYear').text(new Date().getFullYear());

    // Mobile navigation toggle
    const $navToggle = $('#navToggle');
    const $siteNav = $('#siteNav');

    $navToggle.on('click', function () {
        const isOpen = $siteNav.toggleClass('open').hasClass('open');
        $navToggle.attr('aria-expanded', String(isOpen));
    });

    // Close mobile menu when a nav link is clicked
    $siteNav.on('click', '.nav-link', function () {
        $siteNav.removeClass('open');
        $navToggle.attr('aria-expanded', 'false');
    });

    // Persistent Light / Dark Theme Toggle
    const $themeToggle = $('#themeToggle');

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            $themeToggle.find('.theme-icon').html('&#9728;');
            $themeToggle.find('.theme-label').text('Light');
        } else {
            document.documentElement.removeAttribute('data-theme');
            $themeToggle.find('.theme-icon').html('&#9790;');
            $themeToggle.find('.theme-label').text('Dark');
        }
    }

    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(savedTheme);

    $themeToggle.on('click', function () {
        const isDark =
            document.documentElement.getAttribute('data-theme') === 'dark';

        const nextTheme = isDark ? 'light' : 'dark';

        localStorage.setItem(THEME_KEY, nextTheme);
        applyTheme(nextTheme);
    });

    // Bio-data page: placeholder highlighting & browser editor
    let isEditMode = false;

    const $editableCells = $('.editable-cell');
    const $toggleEditBtn = $('#toggleEditBiodata');
    const $resetBtn = $('#resetBiodata');
    const $editNotice = $('#biodataEditNotice');

    // Preserve original HTML details before changing anything
    $editableCells.each(function () {
        const $cell = $(this);

        if ($cell.data('defaultText') === undefined) {
            $cell.data('defaultText', $.trim($cell.text()));
        }
    });

    // Load saved biodata or original HTML details
    function loadSavedBiodata() {
        let saved = {};

        try {
            saved = JSON.parse(
                localStorage.getItem(BIODATA_KEY) || '{}'
            );
        } catch (err) {
            saved = {};
        }

        $editableCells.each(function () {
            const $cell = $(this);

            const field = $cell.data('field');
            const placeholder = $cell.data('placeholder');
            const defaultValue = $cell.data('defaultText');

            const savedValue = saved[field];

            if (savedValue && $.trim(savedValue) !== '') {
                // Show user-customized browser data
                $cell.text(savedValue).removeClass('is-placeholder');

            } else if (
                defaultValue &&
                defaultValue !== placeholder &&
                !/^\[.*\]$/.test(defaultValue)
            ) {
                // Show original details entered in biodata.html
                $cell.text(defaultValue).removeClass('is-placeholder');

            } else {
                // Show placeholder only if no actual details exist
                $cell.text(placeholder).addClass('is-placeholder');
            }
        });
    }

    // Save individual biodata fields
    function saveBiodataField(field, value) {
        let saved = {};

        try {
            saved = JSON.parse(
                localStorage.getItem(BIODATA_KEY) || '{}'
            );
        } catch (err) {
            saved = {};
        }

        const trimmed = $.trim(value);

        if (trimmed === '') {
            delete saved[field];
        } else {
            saved[field] = trimmed;
        }

        localStorage.setItem(
            BIODATA_KEY,
            JSON.stringify(saved)
        );
    }

    // Enter edit mode
    function enterEditMode() {
        isEditMode = true;

        $toggleEditBtn.text('Done Editing');
        $resetBtn.removeClass('hidden');
        $editNotice.removeClass('hidden');

        $editableCells.each(function () {
            const $cell = $(this);

            const field = $cell.data('field');
            const placeholder = $cell.data('placeholder');

            const currentVal = $cell.hasClass('is-placeholder')
                ? ''
                : $cell.text();

            const $input = $('<input>', {
                type: 'text',
                class: 'inline-edit-input',
                value: currentVal,
                placeholder: placeholder
            });

            $input.on('input', function () {
                saveBiodataField(field, $(this).val());
            });

            $cell.empty()
                .append($input)
                .removeClass('is-placeholder');
        });
    }

    // Exit edit mode
    function exitEditMode() {
        isEditMode = false;

        $toggleEditBtn.text('Customize Placeholders');
        $resetBtn.addClass('hidden');
        $editNotice.addClass('hidden');

        $editableCells.each(function () {
            const $cell = $(this);
            const field = $cell.data('field');

            const $input = $cell.find('input');

            if ($input.length) {
                saveBiodataField(field, $input.val());
            }
        });

        loadSavedBiodata();
    }

    // Initialize biodata editor
    if ($editableCells.length) {
        loadSavedBiodata();

        $toggleEditBtn.on('click', function () {
            if (isEditMode) {
                exitEditMode();
            } else {
                enterEditMode();
            }
        });

        // Reset browser customization
        $resetBtn.on('click', function () {
            localStorage.removeItem(BIODATA_KEY);

            if (isEditMode) {
                exitEditMode();
            } else {
                loadSavedBiodata();
            }
        });
    }

    // Print / Save PDF button
    $('#printPageBtn').on('click', function () {
        if (isEditMode) {
            exitEditMode();
        }

        window.print();
    });

    // Resume page: interactive skills category filter
    const $skillFilters = $('#skillFilters');

    if ($skillFilters.length) {
        $skillFilters.on('click', '.filter-pill', function () {
            const $btn = $(this);
            const selected = $btn.data('filter');

            $skillFilters.find('.filter-pill').removeClass('active');
            $btn.addClass('active');

            if (selected === 'all') {
                $('.skill-group').stop(true, true).fadeIn(150);
            } else {
                $('.skill-group').each(function () {
                    const $group = $(this);

                    if ($group.data('category') === selected) {
                        $group.stop(true, true).fadeIn(150);
                    } else {
                        $group.stop(true, true).hide();
                    }
                });
            }
        });
    }
});
