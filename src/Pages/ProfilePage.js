import { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";

// Components
import Header from '../Components/Header';
import Footer from '../Components/Footer';

function ProfilePage() {
    const [user, setUser] = useState(null);
    const [userProducts, setUserProducts] = useState([]);
    const [profileImage, setProfileImage] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [userInfo, setUserInfo] = useState({ username: '', town: '', signupDate: '' });
    const fileInputRef = useRef(null);

    useEffect(() => {



    }, []);

    const formatDate = (date) => {
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        return date.toLocaleDateString(undefined, options);
    };

    const handleDivClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleImageChange = async (e) => {

    };

    const handleDeleteProduct = async (productId) => {

    };

    return (
        <>
            <Header />

            <div className='profilePage'>
                {!user ? (
                    <div className='noUser'>
                        <p>Please log in to view your profile.</p>
                    </div>
                ) : (
                    <div className='container'>

                        <div className='links'>
                            <ul>
                                <li>الملف الشخصي</li>
                            </ul>
                        </div>

                        <div>
                            <div className='userDetails'>
                                <div className='profile'>
                                    <div>
                                        <div className="profileImage" onClick={handleDivClick}
                                            style={{ backgroundImage: `url(${profileImage})` }}
                                        ></div>
                                        <input type="file" accept="image/*" onChange={handleImageChange}
                                            style={{ display: 'none' }}
                                            ref={fileInputRef}
                                            disabled={uploading}
                                        />
                                        {uploading && <p>Uploading...</p>}
                                    </div>

                                    <div className='profileInfo'>
                                        <h2 className='userName'>{userInfo.username}</h2>
                                        <div className='more'>
                                            <p>البلد: {userInfo.town}</p>
                                            |
                                            <p>تاريخ الانضمام: {userInfo.signupDate}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className='currentAdds'>
                                    {userProducts.length === 0 ? (
                                        <p>لا يوجد منتجات للبيع لدى البائع</p>
                                    ) : (
                                        <>
                                            <h3>منتجات معروضة للبيع:</h3>
                                            <ul>
                                                {userProducts.map((product) => (
                                                    <li key={product.productId}>
                                                        <img src={product.prImg1} alt={product.prName} />
                                                        <p>{product.prName}</p>
                                                        <p>₪{product.prPrice}</p>
                                                        <button className='btn' onClick={() => handleDeleteProduct(product.productId)}>حذف المنتج</button>
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </>
    );
}

export default ProfilePage;
