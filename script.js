function openTab(evt, tabName) {
    // 1. 모든 탭 내용(tab-content)을 찾아서 숨깁니다.
    let tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].style.display = "none";
    }

    // 2. 모든 탭 버튼(tab-button)을 찾아서 'active' 상태를 해제합니다.
    let tabButtons = document.getElementsByClassName("tab-button");
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].className = tabButtons[i].className.replace(" active", "");
    }

    // 3. 사용자가 클릭한 탭의 내용을 보여주고, 클릭한 버튼을 'active' 상태로 만듭니다.
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}