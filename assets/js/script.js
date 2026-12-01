'use strict';

const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterValue = function (el) {
  return (el.dataset.filter || el.textContent || "").trim();
};

const filterFunc = function (selectedValue) {
  filterItems.forEach(function (item) {
    const show = selectedValue === "全部" || selectedValue === item.dataset.category;
    item.classList.toggle("active", show);
  });
};

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

selectItems.forEach(function (item) {
  item.addEventListener("click", function () {
    const selectedValue = filterValue(this);
    if (selectValue) selectValue.textContent = this.textContent.trim();
    if (select) elementToggleFunc(select);
    filterFunc(selectedValue);
    filterBtn.forEach(function (btn) {
      btn.classList.toggle("active", filterValue(btn) === selectedValue);
    });
  });
});

let lastClickedBtn = filterBtn[0];

filterBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const selectedValue = filterValue(this);
    if (selectValue) selectValue.textContent = this.textContent.trim();
    filterFunc(selectedValue);
    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const target = this.textContent.trim();
    pages.forEach(function (page, index) {
      const match = page.dataset.page === target;
      page.classList.toggle("active", match);
      if (navigationLinks[index]) navigationLinks[index].classList.toggle("active", match);
    });
    window.scrollTo(0, 0);
  });
});
