import { animate } from 'animejs';

animate('.container', {
    translateX: 500,
    left: '240px',
    easing: 'easeInOutQuad',
    borderRadius: ['0%', '50%'],
    rotate: '3turn',
    backgroundColor: '#000',
    duration: 3000
});