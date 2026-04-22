/**
 * 技遇青年 - JavaScript交互逻辑
 * 完全按照设计规范实现
 */

// ============================================
// 全局变量
// ============================================
let currentPage = 'home';
let touchStartX = 0;
let touchEndX = 0;

// ============================================
// 页面切换
// ============================================
function switchPage(page) {
    if (page === currentPage) return;
    
    const currentEl = document.getElementById('page-' + currentPage);
    const targetEl = document.getElementById('page-' + page);
    
    if (!currentEl || !targetEl) return;
    
    // 移除当前页面的active类
    currentEl.classList.remove('active');
    
    // 添加目标页面的active类
    targetEl.classList.add('active');
    
    // 更新底部导航状态
    updateNavActive(page);
    
    // 更新当前页面
    currentPage = page;
    
    // 滚动到顶部
    targetEl.scrollTop = 0;
}

function updateNavActive(page) {
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
        if (item.dataset.page === page) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// ============================================
// 底部导航点击事件
// ============================================
document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', (e) => {
        const page = item.dataset.page;
        if (page) {
            switchPage(page);
        }
    });
});

// ============================================
// 触摸滑动切换页面
// ============================================
document.querySelectorAll('.page').forEach(page => {
    page.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    page.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
});

function handleSwipe() {
    const swipeThreshold = 80;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) < swipeThreshold) return;
    
    const pages = ['home', 'discover', 'message', 'profile'];
    const currentIndex = pages.indexOf(currentPage);
    
    if (diff > 0) {
        if (currentIndex < pages.length - 1) {
            switchPage(pages[currentIndex + 1]);
        }
    } else {
        if (currentIndex > 0) {
            switchPage(pages[currentIndex - 1]);
        }
    }
}

// ============================================
// 键盘导航
// ============================================
document.addEventListener('keydown', (e) => {
    const pages = ['home', 'discover', 'message', 'profile'];
    const currentIndex = pages.indexOf(currentPage);
    
    if (e.key === 'ArrowRight' && currentIndex < pages.length - 1) {
        switchPage(pages[currentIndex + 1]);
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        switchPage(pages[currentIndex - 1]);
    }
});

// ============================================
// Toast提示
// ============================================
let toastTimer = null;

function showToast(message, duration = 2000) {
    const toast = document.getElementById('toast');
    
    if (toastTimer) {
        clearTimeout(toastTimer);
    }
    
    toast.textContent = message;
    toast.classList.add('show');
    
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ============================================
// 消息Tab切换
// ============================================
document.querySelectorAll('.tab-pill').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab-pill').forEach(t => {
            t.classList.remove('active');
        });
        tab.classList.add('active');
        showToast('切换到：' + tab.textContent);
    });
});

// ============================================
// 搜索框聚焦效果
// ============================================
document.querySelectorAll('.search-box input, .search-box-white input').forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.boxShadow = '0 2px 12px rgba(123, 97, 255, 0.15)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.boxShadow = 'none';
    });
});

// ============================================
// 话题标签点击
// ============================================
document.querySelectorAll('.topic-tag, .topic-border').forEach(tag => {
    tag.addEventListener('click', () => {
        const topic = tag.textContent;
        showToast('搜索：' + topic);
    });
});

// ============================================
// 点赞功能
// ============================================
document.querySelectorAll('.feed-actions span:nth-child(2), .qa-footer span:nth-child(3)').forEach(btn => {
    if (btn.querySelector('.fa-heart')) {
        btn.style.cursor = 'pointer';
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const icon = btn.querySelector('i');
            let count = parseInt(btn.textContent.trim());
            
            if (icon.classList.contains('fas')) {
                icon.classList.remove('fas');
                icon.classList.add('far');
                btn.innerHTML = '<i class="far fa-heart"></i> ' + (count - 1);
            } else {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#FF3B30';
                btn.innerHTML = '<i class="fas fa-heart" style="color: #FF3B30;"></i> ' + (count + 1);
            }
        });
    }
});

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('技遇青年小程序已加载');
    document.getElementById('page-home').classList.add('active');
});

// ============================================
// 模拟API
// ============================================
const API = {
    getHomeData: () => Promise.resolve({}),
    getDiscoverData: () => Promise.resolve({}),
    getMessages: () => Promise.resolve({}),
    toggleLike: () => Promise.resolve({ success: true })
};
