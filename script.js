const tabs = document.querySelectorAll('.tab-btn');
const all_content = document.querySelectorAll('.content');

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {

        // remove active from all tabs
        tabs.forEach(tab => tab.classList.remove('active'));

        // hide content
        all_content.forEach(content => content.style.display = 'none');
        // activate by clicking
        tab.classList.add('active');

        // show content
        all_content[index].style.display = 'block';
    });
});

// default open first tab
tabs[0].classList.add('active');
all_content[0].style.display = 'block';
