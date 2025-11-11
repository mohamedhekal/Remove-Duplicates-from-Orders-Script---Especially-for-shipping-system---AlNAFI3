// Popup Script
document.addEventListener('DOMContentLoaded', function () {
    const removeBtn = document.getElementById('removeBtn');

    removeBtn.addEventListener('click', function () {
        // الحصول على التبويب النشط
        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            if (tabs[0]) {
                // إرسال رسالة إلى content script
                chrome.tabs.sendMessage(tabs[0].id, { action: 'removeDuplicates' }, function (response) {
                    if (chrome.runtime.lastError) {
                        console.error('Error:', chrome.runtime.lastError);
                        alert('حدث خطأ. تأكد من أنك على صفحة الطلبات.');
                    }
                });
            }
        });
    });
});

