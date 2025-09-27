let NowPlaying = document.querySelector('.nowplaying')
let keys = document.querySelectorAll('.key')

window.addEventListener('keydown', function (e) {
    // اون المنتی که کلاس key  رو داره و دیتا کی  برابر با کی کد دکمه فشار داده شده هستش رو انتخاب کن 
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`)
    const audio = this.document.querySelector(`audio[data-key="${e.keyCode}"]`)
    // از dataset ّبرای گرفتن اتریبیوت های یک المنت اسفتاده میکنیم 
    const note = key.dataset.note
    NowPlaying.textContent = note
    // با کلیک کردن روی هر دکمه کلاس استایل رو به اون میدیم 
    key.classList.add('playing')
    audio.currentTime = 0
    audio.play()
})


keys.forEach(key =>
    key.addEventListener('transitionend', function () {
        key.classList.remove('playing')
    }))