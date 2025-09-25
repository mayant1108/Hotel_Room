import React from 'react';
import './Style.css';

const Home = () => {
    const arr = [
        {
            img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1295441703437640684/original/46f8fac4-8f46-4a7a-bbe3-1d60a8fbd1b8.jpeg?im_w=1200",
            title: "Flat in Gurugum",
            price: "₹12,371 for 2 night",
            rating: "",
            notification: "Guest favourite"
        },
        {
            img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1404128267809996280/original/875beb98-e912-4c46-b0b9-e76cbbc50ef0.jpeg?im_w=1200 ",
            title: "Flat in Gurugum",
            price: "₹6,551n for 2 night",
            rating: "",
        },
        {
            img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1404128267809996280/original/875beb98-e912-4c46-b0b9-e76cbbc50ef0.jpeg?im_w=1200 ",
            title: "Flat in Gurugum",
            price: "₹6,631n for 2 night",
            rating: "",
            notification: "Guest favourite"
        },
        {
            img: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTE2NjUyNDkxOTg3NDIxMTcwNg%3D%3D/original/d825f7c6-786b-4aeb-a01a-84cfd83177d6.jpeg?im_w=1200 ",
            title: "Flat in Gurugum",
            price: "₹5,300n for 2 night",
            rating: "",
        },
        {
            img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1047069891300046463/original/99b00462-7fc8-46b4-bd23-46ec1c0c9fe2.jpeg?im_w=1200 ",
            title: "Flat in Gurugum",
            price: "₹6,971n for 2 night",
            rating: "",
            notification: "Guest favourite"
        },
        {
            img: "https://a0.muscache.com/im/pictures/miso/Hosting-1410660335902526080/original/02cc5970-e9b3-4560-a988-b0e36818377d.jpeg?im_w=1200",
            title: "Flat in Gurugum",
            price: "₹3,650n for 2 night",
            rating: "",
            notification: "Guest favourite"
        },
        {
            img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1112020356827675677/original/76d645bb-afd2-4309-8b88-cbabafbf3992.jpeg?im_w=1200",
            title: "Flat in Gurugum",
            price: "₹3,848n for 2 night",
            rating: "",
            notification: "Guest favourite"
        },
       
    ];

    const arr2 = [
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTI4NzM5MDMwNTYwNzk5ODA5Mw%3D%3D/original/102081f8-543d-4d56-9ac1-da00dac01b4c.jpeg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '6,400 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-1303679831561650532/original/44f8a9ca-8e9f-40ee-98dd-35960017208d.jpeg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '8,902 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/31f80935-57ce-42e1-8fff-3b5e4f4259d3.jpg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '5,261 for 2 night 4.98',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1338330361574114691/original/b1399838-2d84-431b-a265-0b2bb56b843a.jpeg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '7,530 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-746743352491668998/original/8f444d7d-c07e-4b80-b440-ea0f39c14c8c.jpeg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '2,281 for 2 night 4.8',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM1NDcwMzY3NDgyNTc5NTk3Nw==/original/4c6c45d1-c159-4008-81e0-65dbb850cae6.jpeg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '2,055 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-1275075164568412279/original/47173399-c5d3-4359-9a7e-759085d330b2.jpeg?im_w=1200',
            title: 'Flat in Udaipur',
            price: '7,488 for 2 night 4.94',
            notification: 'Guest favourite'
        },
    ];

    const arr3 = [
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-743071232533526986/original/717e233c-71da-4ab9-b65c-a4b0e5bcaa7a.jpeg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '3,698 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/1220a900-9985-4239-aa21-cb9693529ba0.jpg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '8,902 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-946764199149196620/original/7975da1c-629f-43d6-b0e5-511d27ae8cdd.jpeg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '9,700 for 2 night 4.97',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-1235872661430112064/original/cb77db86-9f07-4916-aa58-6ad35e87ed35.jpeg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '10,596 for 2 night 4.98',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/64415112-8331-4dbb-963d-3320e79ef693.jpg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '8,217 for 2 night 4.98',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-1275143290303455601/original/99c2b508-6364-405b-adcf-2cb146455d70.jpeg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '9,130 for 2 night 4.82',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-977410776605084311/original/1fd99c01-fd8d-46ae-87f3-a7274549c480.jpeg?im_w=1200',
            title: 'Flat in Dehradun',
            price: '3,424 for 2 night 4.94',
            notification: 'Guest favourite'
        },
    ];
     const arr4 = [
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-743071232533526986/original/717e233c-71da-4ab9-b65c-a4b0e5bcaa7a.jpeg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '3,698 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/1220a900-9985-4239-aa21-cb9693529ba0.jpg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '8,902 for 2 night 5.0',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-946764199149196620/original/7975da1c-629f-43d6-b0e5-511d27ae8cdd.jpeg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '9,700 for 2 night 4.97',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-1235872661430112064/original/cb77db86-9f07-4916-aa58-6ad35e87ed35.jpeg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '10,596 for 2 night 4.98',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/64415112-8331-4dbb-963d-3320e79ef693.jpg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '8,217 for 2 night 4.98',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/miso/Hosting-1275143290303455601/original/99c2b508-6364-405b-adcf-2cb146455d70.jpeg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '9,130 for 2 night 4.82',
            notification: 'Guest favourite'
        },
        {
            img: 'https://a0.muscache.com/im/pictures/hosting/Hosting-977410776605084311/original/1fd99c01-fd8d-46ae-87f3-a7274549c480.jpeg?im_w=1200',
            title: 'Flat in New Delhi',
            price: '3,424 for 2 night 4.94',
            notification: 'Guest favourite'
        },
    ];

    return (
        <>
            <nav className='container-fluid'>
                <div className='nav-container'>
                    <div>
                        <a className="navbar-brand imgae" href="#">
                            <img src="https://download.logo.wine/logo/Airbnb/Airbnb-Logo.wine.png" className='logo' alt="Airbnb Logo" />
                        </a>
                    </div>
                    <div className='nav-links'>
                        <div className='nav-item'>
                            <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-ActivitySetup/original/b5a7ef95-2d3a-4aaa-b9d7-6f8c4a91aa2d.png" className='logo1' alt="Home Icon" />
                            <a>Home</a>
                        </div>
                        <div className='nav-item'>
                            <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-ActivitySetup/original/02579423-5d4b-4c71-bedb-0ea18cd293f8.png" className='logo1' alt="Experiences Icon" />
                            <a>Experiences</a>
                        </div>
                        <div className='nav-item'>
                            <img src="https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-ActivitySetup/original/1de966ec-197f-4b72-bbb1-cf4c91876dfa.png" className='logo1' alt="Services Icon" />
                            <a>Services</a>
                        </div>
                    </div>
                    <div className='nav-actions'>
                        <button className='host-button'>Become a host</button>
                        <div className='nav-icons'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className="bi bi-globe" viewBox="0 0 16 16">
                                <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m7.5-6.923c-.67.204-1.335.82-1.887 1.855A8 8 0 0 0 5.145 4H7.5zM4.09 4a9.3 9.3 0 0 1 .64-1.539 7 7 0 0 1 .597-.933A7.03 7.03 0 0 0 2.255 4zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a7 7 0 0 0-.656 2.5zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5zM8.5 5v2.5h2.99a12.5 12.5 0 0 0-.337-2.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5zM5.145 12q.208.58.468 1.068c.552 1.035 1.218 1.65 1.887 1.855V12zm.182 2.472a7 7 0 0 1-.597-.933A9.3 9.3 0 0 1 4.09 12H2.255a7 7 0 0 0 3.072 2.472M3.82 11a13.7 13.7 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5zm6.853 3.472A7 7 0 0 0 13.745 12H11.91a9.3 9.3 0 0 1-.64 1.539 7 7 0 0 1-.597.933M8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855q.26-.487.468-1.068zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.7 13.7 0 0 1-.312 2.5m2.802-3.5a7 7 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7 7 0 0 0-3.072-2.472c.218.284.418.598.597.933M10.855 4a8 8 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4z" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5" />
                            </svg>
                        </div>
                    </div>
                </div>
            </nav>
            <div className='box'>
                <div className='search-item'>
                    <button>Where<br /><span style={{ opacity: '0.8' }}>Search destinations</span></button>
                </div>
                <div className='search-item'>
                    <button>Check in<br /><span style={{ opacity: '0.8' }}>Add dates</span></button>
                </div>
                <div className='search-item'>
                    <button>Check out<br /><span style={{ opacity: '0.8' }}>Add dates</span></button>
                </div>
                <div className='search-item search-with-icon'>
                    <button type='button' className='search-button'>Who<br /><span style={{ opacity: '0.8' }}>Add guests</span></button>
                    <div className='logo3'>
                        <svg xmlns="http://www.w3.org/2000/svg" width='1.3rem' fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
                            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                        </svg>
                    </div>
                </div>
            </div>

            <h3 style={{ marginLeft: '4rem' }} className='heading'>Popular homes in Gurgaon District</h3>
            <div className='arr' style={{ margin: '3vh 4vw'}}>
                {arr.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                ))}
            </div>
            <h3 style={{ marginLeft: '4rem' }}>Available in Udaipur this weekend</h3>
            <div className='arr' style={{ margin: '3vh 4vw' }}>
                {arr2.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                ))}
            </div>
            <h3 style={{ marginLeft: '4rem' }}>Stay in Dehradun</h3>
            <div className='arr' style={{ margin: '3vh 4vw' }}>
                {arr3.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                ))}
            </div>
            <h3 style={{ marginLeft: '4rem' }}>Available in Gautam Buddha Nagar this weekend</h3>
            <div className='arr' style={{ margin: '3vh 4vw' }}>
                {arr3.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                ))}
            </div>
             <h3 style={{ marginLeft: '4rem' }}>Places to stay in South Goa</h3>
            <div className='arr' style={{ margin: '3vh 4vw' }}>
                {arr3.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                ))}
            </div>
             <h3 style={{ marginLeft: '4rem' }}>Check out homes in North Goa</h3>
            <div className='arr' style={{ margin: '3vh 4vw' }}>
                {arr3.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                ))}
            </div>
             <h3 style={{ marginLeft: '4rem' }}>Popular homes in Jodhpur</h3>
            <div className='arr' style={{ margin: '3vh 4vw' }}>
                {arr3.map((data) => (
                    <div className='card' key={data.img}>
                        <div style={{ position: 'relative' }}>
                            <img src={data.img} className='card-img' alt={data.title} />
                            {data.notification && (
                                <p className='notification'>{data.notification}</p>
                            )}
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.price}</p>
                        {data.rating && <p>{data.rating}</p>}
                    </div>
                    
                ))}
            </div>
        </>
    );
};

export default Home;



