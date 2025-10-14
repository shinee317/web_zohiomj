var settings ={
    particles:{
        lenght:500,
        duration:2,
        velocity:100,
        effect: -0.75,
        size:30,
    }

};
(function(){
    let b =0;
    let c=["ms","moz","webkit","o"];
    for(var a=0; a<c.length && !window.requestAnimationFrame; ++a){window.requestAnimationFrame=
        window[c[a]+"RequestAnimationFrame"];
    window.cancelAnimationFrame=window[c[a]+"CancelAnimationFrame"]||
 window[c[a]+"CancelAnimationFrame"];
    }
})