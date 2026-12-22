const ROOMS = [
{
    id: 'triple',
    name: 'Heritage triple suite',
    desc: 'Room for three, with a queen bed plus a single.',
    beds: '1 queen size + 1 single bed',
    guests: '3 guests',
    bathroom: '1 private bathroom',
    included: 'AC, TV, Wi-Fi,  paid breakfast ',

    images: [
        'assets/images/rooms/triple-1.jpg',
        'assets/images/rooms/triple-2.png',
        'assets/images/rooms/triple-3.png',
        'assets/images/rooms/triple-4.png',
        'assets/images/rooms/triple-5.png',
        'assets/images/rooms/triple-6.png'
    ]
},

{
    id: 'four',
    name: 'Heritage quad suite',
    desc: ': 2 queen size beds and a sofa, made for families of four.',
    beds: '2 Queen beds',
    guests: '4 guests',
    bathroom: '1 private bathroom',
    included: 'AC, TV, Wi-Fi,  paid breakfast ',

    images: [
        'assets/images/rooms/four-11.png',
        'assets/images/rooms/four-2.png',
        'assets/images/rooms/four-3.png',
        'assets/images/rooms/four-4.png',
        'assets/images/rooms/four-5.png'
    ]
},

{
    id: 'suite',
    name: 'Heritage Suite Room',
    desc: 'A Queen room with space for a child, .',
    beds: '1 QUEEN bed',
    guests: '2 aduld +1 Child',
    bathroom: 'Private bathroom',
    included: 'AC, TV, Wi-Fi,  paid breakfast ',

    images: [
        'assets/images/rooms/suite-1.jpg',
        'assets/images/rooms/suite-2.png',
		'assets/images/rooms/suite-3.png',
		'assets/images/rooms/suite-4.png'
    ]
},

{
    id: 'floor',
    name: ' heritage family room with balcony',
    desc: 'Our largest room, with its own balcony and private terrace.',
    beds: ' 2 queen and 2 Single',
    guests: '6 guests',
    bathroom: 'Private bathroom',
    included: 'AC, TV, Wi-Fi',

    images: [
        'assets/images/rooms/floor-1.png',
		 'assets/images/rooms/floor-2.png',
		 'assets/images/rooms/floor-3.png',
		 'assets/images/rooms/floor-4.png'
		
    ]
},

{
    id: 'inter',
    name: 'Interconnected Room',
    desc: 'Two interconnected bedrooms for larger families travelling together.',
    beds: '4 double beds (2 per room)',
    guests: 'Up to 8 guests',
    bathroom: '2 private bathrooms',
    included: 'AC, TV, Wi-Fi,  paid breakfast ',

    images: [
        'assets/images/rooms/inter-1.jpg',
		 'assets/images/rooms/inter-2.jpg',
		 'assets/images/rooms/inter-3.jpg',
		 'assets/images/rooms/inter-01.png'
		
    ]
},

{
    id: 'tiny',
    name: 'Tiny Room',
    desc: 'A compact and comfortable room for a peaceful stay.',
    beds: '1 double bed',
    guests: '2 guests',
    bathroom: '1 private bathroom',
    included: 'AC,tv, Wi-Fi, paid breakfast ',

    images: [
        'assets/images/rooms/tiny-1.png',
		'assets/images/rooms/tiny-2.png',
		'assets/images/rooms/tiny-3.png'
    ]
}
];

const roomList = document.getElementById('room-list');

if (roomList) {

    roomList.innerHTML = ROOMS.map((room, index) => `

        <article class="room-showcase-item">

           <div class="room-main-image">

    <img
        id="main-${room.id}"
        src="${room.images[0]}"
        alt="${room.name}"
        onclick="openRoomLightbox(this.src, this.alt)"
        style="cursor: zoom-in;"
    >

</div>

                <div class="room-thumbnails">

                    ${room.images.map((img, i) => `

                        <button
                            class="room-thumb ${i === 0 ? 'active' : ''}"
                            onclick="changeRoomImage('${room.id}', '${img}', this)"
                            aria-label="View room image ${i + 1}"
                        >

                            <img src="${img}" alt="${room.name} view ${i + 1}">

                        </button>

                    `).join('')}

                </div>

            </div>


            <div class="room-information">

                <h2>${room.name}</h2>

                <p class="room-description">
                    ${room.desc}
                </p>


                <div class="room-features">

                    <div class="feature">
                        <span>Beds</span>
                        <p>${room.beds}</p>
                    </div>

                    <div class="feature">
                        <span>Sleeps</span>
                        <p>${room.guests}</p>
                    </div>

                    <div class="feature">
                        <span>Bathroom</span>
                        <p>${room.bathroom}</p>
                    </div>

                    <div class="feature">
                        <span>Included</span>
                        <p>${room.included}</p>
                    </div>

                </div>


                <a
                    href="https://wa.me/918428547800?text=${encodeURIComponent('Hello, I would like to enquire about ' + room.name + ' at Le Sitara.')}"
                    class="room-whatsapp"
                    target="_blank"
                    rel="noopener"
                >

                    <span>◉</span>
                    Enquire on WhatsApp

                </a>

            </div>

        </article>

    `).join('');

}


// Change main gallery image

function changeRoomImage(roomId, image, button) {

    const mainImage = document.getElementById(`main-${roomId}`);

    if (!mainImage) return;

    mainImage.src = image;

    const thumbnails = button.parentElement.querySelectorAll('.room-thumb');

    thumbnails.forEach(thumb => thumb.classList.remove('active'));

    button.classList.add('active');
	
	button.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'center'
});

}
// Open Full Screen Image

function openRoomLightbox(image, alt) {

    const lightbox = document.getElementById('roomLightbox');
    const lightboxImage = document.getElementById('lightboxImage');

    lightboxImage.src = image;
    lightboxImage.alt = alt;

    lightbox.classList.add('active');

    document.body.style.overflow = 'hidden';

}


// Close Full Screen Image

function closeRoomLightbox() {

    const lightbox = document.getElementById('roomLightbox');

    lightbox.classList.remove('active');

    document.body.style.overflow = '';

}


// Close using ESC key

document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape') {
        closeRoomLightbox();
    }

});
