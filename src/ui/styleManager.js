class StyleManager {

    apply(element) {

    element.style.direction = "rtl";
    element.style.textAlign = "right";

}

}

const styleManager = new StyleManager();

export default styleManager;