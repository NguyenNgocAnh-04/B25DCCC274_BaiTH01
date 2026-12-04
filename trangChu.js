document.addEventListener('DOMContentLoaded', function(){
    AOS.init({
        duration: 800,
        once: true,
    })
})

document.addEventListener('DOMContentLoaded', function(){
    const dateElement = document.getElementById('current-date');
    if (dateElement){
        const today = new Date();
        const options = { day: '2-digit', month: '2-digit', year: 'numeric'};
        const formattedDate = today.toLocaleDateString('vi-VN', options);
        dateElement.textContent = formattedDate;
    }
});

document.addEventListener('DOMContentLoaded', function(){
    const toggleBtn = document.getElementById('thêm-toggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark'){
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (toggleBtn){
        toggleBtn.addEventListener('click', function(){
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark'){
                localStorage.setItem('theme', 'light');
            }
            else{
                document.documentElement.setAttribute('dât-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
});


// tạo các file cần thiết trên terminal 
// 