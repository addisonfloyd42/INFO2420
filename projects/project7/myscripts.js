PrintButton1 = new Image
PrintButton2 = new Image
logo1 = new Image
logo2 = new Image


var imgArray = new Array(
    'Image1Lg.jpg',
    'Image2Lg.jpg',
    'Image3Lg.jpg',
    'Image4Lg.jpg'
);


var titleArray = new Array(
    'Man holding his Snake',
    'Bird and a Dog',
    'Woman and her Dog',
    'Pig'
);

var imgPath = "images/fullsize/";

function swapImage(imgID) {

    var theImage = document.getElementById('theImage');
    var textDiv = document.getElementById('bottomText');

    var newImg;
    var textTitle;

    newImg = imgArray[imgID];
    theImage.src = imgPath + newImg;

    textTitle = titleArray[imgID];

    textDiv.innerHTML = textTitle;
}

function preloadImages() {
    for (var i = 0; i < imgArray.length; i++) {
        var tmpImg = new Image;
        tmpImg.src = imgPath + imgArray[i];
    }
}

