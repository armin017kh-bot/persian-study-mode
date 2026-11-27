class ReaderMode {

    apply(element) {

    element.style.lineHeight = "2";
    element.style.fontSize = "18px";
    element.style.maxWidth = "900px";
    element.style.margin = "40px auto";
    element.style.padding = "20px";

}

}

const readerMode = new ReaderMode();

export default readerMode;