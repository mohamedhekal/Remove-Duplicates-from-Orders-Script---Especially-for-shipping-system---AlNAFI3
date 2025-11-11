// Content Script لإزالة التكرار من الطلبات
// Content Script to remove duplicate orders

(function () {
    'use strict';

    // دالة لإزالة التكرار
    function removeDuplicates() {
        // الحصول على جدول الطلبات
        const table = document.querySelector('table#smarty_table_com_dot_app_dot_cust_dot_logistics_dot_ReadyToPrint');
        if (!table) {
            alert('لم يتم العثور على جدول الطلبات');
            return;
        }

        const tbody = table.querySelector('tbody');
        if (!tbody) {
            alert('لم يتم العثور على بيانات الطلبات');
            return;
        }

        const rows = Array.from(tbody.querySelectorAll('tr'));
        if (rows.length === 0) {
            alert('لا توجد طلبات في الجدول');
            return;
        }

        // خريطة لتخزين الطلبات الفريدة
        const uniqueOrders = new Map();
        const duplicates = [];

        // مسح جميع التحديدات أولاً
        rows.forEach(row => {
            const checkbox = row.querySelector('input[type="checkbox"].form-check-input');
            if (checkbox) {
                checkbox.checked = false;
            }
        });

        // معالجة كل صف
        rows.forEach((row, index) => {
            const cells = row.querySelectorAll('td');

            // الحصول على العنوان (العمود الخامس - index 4)
            const addressCell = cells[4];
            // الحصول على اسم الزبون (العمود السادس - index 5)
            const nameCell = cells[5];

            if (!addressCell || !nameCell) {
                return;
            }

            const address = (addressCell.textContent || '').trim();
            const name = (nameCell.textContent || '').trim();

            // إنشاء مفتاح فريد من العنوان والاسم
            const key = `${address}|${name}`;

            // البحث عن checkbox في الصف
            const checkbox = row.querySelector('input[type="checkbox"].form-check-input');

            if (!checkbox) {
                return;
            }

            // إذا كان هذا الطلب فريد (لم يظهر من قبل)
            if (!uniqueOrders.has(key)) {
                // حفظ الطلب الأول
                uniqueOrders.set(key, {
                    row: row,
                    checkbox: checkbox,
                    address: address,
                    name: name,
                    index: index + 1
                });
                // تحديد checkbox للطلب الأول
                checkbox.checked = true;

                // اختيار أول خيار من القائمة المنسدلة
                const selectElement = row.querySelector('select.select2');
                if (selectElement) {
                    // الحصول على أول خيار غير فارغ
                    const firstOption = selectElement.querySelector('option:not([value=""])');
                    if (firstOption && selectElement.value !== firstOption.value) {
                        selectElement.value = firstOption.value;

                        // تشغيل event onchange إذا كان موجوداً
                        if (selectElement.onchange) {
                            selectElement.onchange();
                        }

                        // تحديث Select2 إذا كان مستخدماً
                        if (window.jQuery && jQuery(selectElement).data('select2')) {
                            jQuery(selectElement).trigger('change');
                        }
                    }
                }
            } else {
                // هذا طلب مكرر
                duplicates.push({
                    row: row,
                    checkbox: checkbox,
                    address: address,
                    name: name,
                    index: index + 1
                });
                // إلغاء تحديد checkbox للطلبات المكررة
                checkbox.checked = false;
            }
        });

        // عرض النتائج
        const totalOrders = rows.length;
        const uniqueCount = uniqueOrders.size;
        const duplicateCount = duplicates.length;

        console.log('=== نتائج إزالة التكرار ===');
        console.log(`إجمالي الطلبات: ${totalOrders}`);
        console.log(`الطلبات الفريدة: ${uniqueCount}`);
        console.log(`الطلبات المكررة: ${duplicateCount}`);

        if (duplicates.length > 0) {
            console.log('\nالطلبات المكررة التي تم إلغاء تحديدها:');
            duplicates.forEach(dup => {
                console.log(`- صف ${dup.index}: ${dup.name} - ${dup.address}`);
            });
        }

        // عرض رسالة للمستخدم
        alert(`تمت المعالجة بنجاح!\n\n` +
            `إجمالي الطلبات: ${totalOrders}\n` +
            `الطلبات الفريدة المحددة: ${uniqueCount}\n` +
            `الطلبات المكررة (تم إلغاء تحديدها): ${duplicateCount}`);
    }

    // إضافة زر في الصفحة لتشغيل السكربت
    function addButton() {
        // التحقق من وجود الجدول أولاً
        const table = document.querySelector('table#smarty_table_com_dot_app_dot_cust_dot_logistics_dot_ReadyToPrint');
        if (!table) {
            return;
        }

        // التحقق من عدم وجود الزر مسبقاً
        if (document.getElementById('remove-duplicates-btn')) {
            return;
        }

        // إنشاء الزر
        const button = document.createElement('button');
        button.id = 'remove-duplicates-btn';
        button.textContent = 'إزالة التكرار من الطلبات';
        button.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            padding: 12px 20px;
            background-color: #28a745;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            font-family: Arial, sans-serif;
        `;

        button.onmouseover = function () {
            this.style.backgroundColor = '#218838';
        };

        button.onmouseout = function () {
            this.style.backgroundColor = '#28a745';
        };

        button.onclick = function () {
            removeDuplicates();
        };

        document.body.appendChild(button);
    }

    // الاستماع لرسائل من popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === 'removeDuplicates') {
            removeDuplicates();
            sendResponse({ success: true });
        }
        return true;
    });

    // محاولة إضافة الزر عند تحميل الصفحة
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addButton);
    } else {
        addButton();
    }

    // إعادة المحاولة بعد تأخير قصير (في حالة تحميل الجدول بشكل ديناميكي)
    setTimeout(addButton, 2000);

    // مراقبة التغييرات في DOM (للمحتوى الديناميكي)
    const observer = new MutationObserver(() => {
        addButton();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();

