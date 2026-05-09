/* =============================================================================== */
/* CAROUSEL.JS - QUẢN LÝ CHỨC NĂNG CAROUSEL/SLIDER                               */
/* File này xử lý tất cả các tương tác của carousel (chuyển ảnh, click nút, v.v) */
/* =============================================================================== */

// Chạy code khi trang web tải xong
document.addEventListener('DOMContentLoaded', function() {
    // Chờ một chút để đảm bảo Bootstrap đã sẵn sàng
    setTimeout(function() {
        initializeCarousel();
    }, 100);
});

// Hàm khởi tạo carousel
function initializeCarousel() {
    // Tìm element carousel với id "slider"
    var carouselElement = document.getElementById('slider');
    
    // Kiểm tra xem carousel element có tồn tại không
    if (!carouselElement) {
        console.error('Carousel element với id "slider" không tìm thấy!');
        return;
    }
    
    // Tìm các nút control (mũi tên)
    var prevButton = document.querySelector('.carousel-control-prev');
    var nextButton = document.querySelector('.carousel-control-next');
    
    // Tìm các chấm indicator
    var indicators = document.querySelectorAll('.carousel-indicators li');
    
    // Khởi tạo Carousel từ Bootstrap
    // carousel sẽ lưu trữ instance của carousel
    var carousel = new bootstrap.Carousel(carouselElement, {
        interval: 5000,  // Tự động chuyển ảnh mỗi 5 giây
        wrap: true,      // Khi đến ảnh cuối, quay lại ảnh đầu
        keyboard: true   // Cho phép dùng phím mũi tên để điều khiển
    });
    
    // Thêm event listener cho nút "tiếp theo"
    if (nextButton) {
        nextButton.addEventListener('click', function(e) {
            e.preventDefault();  // Ngăn chặn hành động mặc định
            carousel.next();     // Chuyển sang ảnh tiếp theo
            console.log('Clicked next button');
        });
    }
    
    // Thêm event listener cho nút "quay lại"
    if (prevButton) {
        prevButton.addEventListener('click', function(e) {
            e.preventDefault();  // Ngăn chặn hành động mặc định
            carousel.prev();     // Quay lại ảnh trước đó
            console.log('Clicked prev button');
        });
    }
    
    // Thêm event listener cho các chấm indicator
    indicators.forEach(function(indicator, index) {
        indicator.addEventListener('click', function(e) {
            e.preventDefault();  // Ngăn chặn hành động mặc định
            // Chuyển tới slide tương ứng
            carousel.to(index);
            console.log('Clicked indicator:', index);
        });
    });
    
    // Lắng nghe sự kiện khi slide thay đổi để cập nhật indicator
    carouselElement.addEventListener('slide.bs.carousel', function(e) {
        // e.direction cho biết chiều: 'left' (next) hoặc 'right' (prev)
        // e.relatedTarget là element sẽ hiển thị
        console.log('Carousel sliding to item:', e.to);
    });
    
    // Lắng nghe sự kiện khi slide đã thay đổi xong
    carouselElement.addEventListener('slid.bs.carousel', function(e) {
        console.log('Carousel slid to item:', e.to);
        // Cập nhật UI nếu cần thiết
    });
    
    console.log('Carousel initialized successfully!');
}

/* =============================================================================== */
/* GIẢI THÍCH CÁC PHƯƠNG THỨC BOOTSTRAP CAROUSEL:                                */
/* =============================================================================== */
/*
- carousel.next()     : Chuyển sang ảnh tiếp theo
- carousel.prev()     : Quay lại ảnh trước đó  
- carousel.to(number) : Chuyển tới ảnh thứ n (0 = ảnh đầu tiên)
- carousel.pause()    : Dừng tự động chuyển ảnh
- carousel.cycle()    : Bắt đầu tự động chuyển ảnh lại
- carousel.dispose()  : Hủy instance carousel

CÁC SỰ KIỆN:
- slide.bs.carousel   : Phát ra trước khi chuyển slide
- slid.bs.carousel    : Phát ra sau khi chuyển slide xong
*/
