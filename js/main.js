document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.numbers-inputs')
    const result = document.getElementById('result')
    const history = document.getElementById('history')

    // قيم افتراضية
    result.value = result.value || '0'
    history.value = history.value || ''

    container.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn')
        if (!btn) return

        // زرار حذف لو معرف بالـ id أو data-action
        if (btn.id === 'delete' || btn.dataset.action === 'delete') {
            result.value = result.value.length > 1 ? result.value.slice(0, -1) : '0'
            return
        }

        // اعمل قيمة من dataset.data-value او من النص داخل الزرار
        const val = btn.dataset.value ?? btn.innerText.trim()
        const action = btn.dataset.action

        if (!val && !action) return

        // ارقام او نقطة
        if (val && (!isNaN(val) || val === '.')) {
            if (result.value === '0' && val !== '.') result.value = val
            else if (val === '.' && result.value.includes('.')) return
            else result.value += val
            return
        }

        // مسح الكل
        if (action === 'clear' || val === 'C') {
            result.value = '0'
            history.value = '0'
            return
        }

        // يساوي
        if (action === 'equal' || val === '=') {
            if (history.value === '') return
            history.value = history.value + result.value
            try {
                // نحسب التعبير بعد ازالة الفراغات
                result.value = String(eval(history.value.replace(/\s+/g, '')))
            } catch {
                result.value = 'Error'
            }
            return
        }


        // زرار التربيع (sqr)
        if (btn.id === 'square') {
            let num = parseFloat(result.value) || 0
            history.value += `sqr(${num}) `
            result.value = String(num * num)
            return
        }

        // عمليّات
        if (val && ['+', '-', '*', '/', '%', '^'].includes(val)) {
            // لو ضغطت عملية من غير ما تدخل رقم جديد تعويض العلامة الأخيرة
            if (result.value === '0' && history.value !== '') {
                history.value = history.value.replace(/\s[+\-*/^%]\s$/, ` ${val} `)
                return
            }
            // عادي: ضيف الرقم الحالي + العملية
            history.value += result.value + ' ' + val + ' '
            result.value = '0'
            return
        }
    })
})
