 const menu = document.getElementById('nav_icon');
    const navigation = document.getElementsByTagName('nav')[0];

    function menuOpen() {
        if(navigation.style.visibility === 'visible') {
            navigation.style.visibility = 'hidden';
        } else {
            navigation.style.visibility = 'visible';
        }
    }    