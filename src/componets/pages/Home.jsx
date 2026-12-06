import { useState } from "react";
import hero from "../../assets/images/amico.png";
import docs from "../../assets/images/amico4.png";
import laptop from "../../assets/images/55.png";
import folders from "../../assets/images/67.png";
import icon1 from "../../assets/images/icon.png";
import icon2 from "../../assets/images/ICON2.png";
import icon3 from "../../assets/images/icon3.png";
import icon4 from "../../assets/images/icon4.png";
import post1 from "../../assets/images/image bg.png";
import post2 from "../../assets/images/Bitmap.png";
import post3 from "../../assets/images/Bitmap1.png";
import avatar1 from "../../assets/images/Ellipse 2.png";
import avatar2 from "../../assets/images/Ellipse 3.png";
import avatar3 from "../../assets/images/Ellipse 4.png";
import screen from "../../assets/images/screen.png";

const features = [
    { icon: icon1, title: "First click tests", text: "While most people enjoy casino gambling," },
    { icon: icon2, title: "Design surveys", text: "Sports betting, lottery and bingo playing for the fun" },
    { icon: icon3, title: "Preference tests", text: "The Myspace page defines the individual." },
    { icon: icon4, title: "Five second tests", text: "Personal choices and the overall personality of the person." },
];

const posts = [
    { img: post1, title: "Increasing Prosperity With Positive Thinking" },
    { img: post2, title: "Motivation Is The First Step To Success", active: true },
    { img: post3, title: "Success Steps For Your Personal Or Business" },
];

const plans = [
    { name: "Free", price: 0, items: ["Only 2 Operators", "Notifications", "Landing Pages"] },
    { name: "Standard", price: 5, items: ["5+ Operators", "Notifications", "Landing Pages"] },
    { name: "Premium", price: 10, items: ["10+ Operators", "Notifications", "Landing Pages"] },
];

const reviews = [
    { avatar: avatar1, name: "Wahid Ari", role: "Designer" },
    { avatar: avatar2, name: "Wahid Ari", role: "Designer" },
    { avatar: avatar3, name: "Wahid Ari", role: "Designer" },
];

export default function Home() {
    const [active, setActive] = useState(1);

    return (
        <>
            {/* Hero */}
            <section className="hero">
                <div className="container hero__inner">
                    <div className="hero__text">
                        <h1>Work at the speed of thought</h1>
                        <p>Tools, tutorials, design and innovation experts, all in one place! The most intuitive way to imagine your next user experience.</p>
                        <div className="hero__buttons">
                            <button className="btn btn--green">Get started</button>
                            <a href="#video" className="link-video">
                                <span className="play" />
                                Watch the Video
                            </a>
                        </div>
                    </div>
                    <div className="hero__image">
                        <img src={hero} alt="Hero" />
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features">
                <div className="container">
                    <h2 className="features__title">Product was Built Specifically for You</h2>

                    <div className="features__grid">
                        {features.map((f) => (
                            <div className="feature" key={f.title}>
                                <img className="feature__icon" src={f.icon} alt="" />
                                <h4>{f.title}</h4>
                                <p>{f.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="features__cta">
                        <button className="btn btn--green">SIGN UP NOW</button>
                    </div>
                </div>
            </section>

            {/* Management */}
            <section className="info">
                <div className="container info__inner">
                    <div className="info__content">
                        <p className="info__label">Effortless Validation for</p>
                        <h2 className="info__title">Management</h2>
                        <p className="info__text">
                            The Myspace page defines the individual, his or her characteristics, traits, personal choices and the overall personality of the person.
                        </p>

                        <h4 className="info__sub">Accessory makers</h4>
                        <p className="info__text">
                            While most people enjoy casino gambling, sports betting, lottery and bingo playing for the fun
                        </p>

                        <h4 className="info__sub">Alterationists</h4>
                        <p className="info__text">
                            If you are looking for a new way to promote your business that won't cost you more money.
                        </p>
                    </div>

                    <div className="info__image">
                        <img src={docs} alt="Management" />
                    </div>
                </div>
            </section>

            {/* Customer Support */}
            <section className="info info--reverse">
                <div className="container info__inner">
                    <div className="info__content">
                        <p className="info__label">Easier decision making for</p>
                        <h2 className="info__title">Customer Support</h2>
                        <p className="info__text">
                            The Myspace page defines the individual, his or her characteristics, traits, personal choices and the overall personality of the person.
                        </p>

                        <ul className="checklist">
                            <li>
                                <span className="dot dot--orange" />
                                <p>Never worry about overpaying for your energy again.</p>
                            </li>
                            <li>
                                <span className="dot dot--red" />
                                <p>We will only switch you to energy companies that we trust and will treat you right</p>
                            </li>
                            <li>
                                <span className="dot dot--blue" />
                                <p>We track the markets daily and know where the savings are.</p>
                            </li>
                        </ul>
                    </div>

                    <div className="info__image">
                        <img src={laptop} alt="Customer Support" />
                    </div>
                </div>
            </section>

            {/* Collaborative */}
            <section className="info">
                <div className="container info__inner">
                    <div className="info__content">
                        <p className="info__label">Optimisation for</p>
                        <h2 className="info__title">Collaborative</h2>
                        <p className="info__text">
                            Few would argue that, despite the advancements of feminism over the past three decades, women still face a double standard when it comes to their behavior.
                        </p>

                        <h4 className="info__sub">Accessory makers</h4>
                        <p className="info__text">
                            While most people enjoy casino gambling, sports betting, lottery and bingo playing for the fun
                        </p>

                        <h4 className="info__sub">Alterationists</h4>
                        <p className="info__text">
                            If you are looking for a new way to promote your business that won't cost you more money.
                        </p>
                    </div>

                    <div className="info__image">
                        <img src={folders} alt="Collaborative" />
                    </div>
                </div>
            </section>

            {/* Contents Strategies */}
            <section className="strategies">
                <div className="container">
                    <h2 className="strategies__title">Contents Strategies</h2>
                    <p className="strategies__sub">We focus on ergonomics and meeting you where you work. It's only a keystroke away.</p>

                    <div className="cards">
                        {posts.map((p) => (
                            <article className={"card" + (p.active ? " card--active" : "")} key={p.title}>
                                <img src={p.img} alt="" />
                                <div className="card__body">
                                    <p className="card__meta">By <b>Wahid Ari</b> | 03 March 2019</p>
                                    <h3 className="card__title">{p.title}</h3>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="dots">
                        <span />
                        <span className="active" />
                        <span />
                    </div>
                </div>
            </section>

            {/* Price Table */}
            <section className="pricing">
                <div className="container">
                    <h2 className="pricing__title">Price Table</h2>
                    <p className="pricing__sub">We offer competitive price</p>

                    <div className="pricing__grid">
                        {plans.map((p, i) => (
                            <div
                                className={"price-card" + (active === i ? " price-card--active" : "")}
                                key={p.name}
                                onMouseEnter={() => setActive(i)}
                            >
                                <h3 className="price-card__name">{p.name}</h3>
                                <p className="price-card__desc">Brief price description</p>

                                <div className="price-card__price">
                                    <b>{p.price}</b>
                                    <span className="price-card__unit">
                                        <i>$</i>
                                        <small>Per / month</small>
                                    </span>
                                </div>

                                <ul className="price-card__list">
                                    {p.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>

                                <button className="btn btn--green">Order Now</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What Clients Say */}
            <section className="reviews">
                <div className="container">
                    <h2 className="reviews__title">What Clients Say</h2>
                    <p className="reviews__sub">
                        Problems trying to resolve the conflict between<br />
                        the two major realms of Classical physics: Newtonian mechanics
                    </p>

                    <div className="reviews__grid">
                        {reviews.map((r, i) => (
                            <div className="review" key={i}>
                                <div className="review__stars">★★★★☆</div>
                                <p className="review__text">
                                    Product helps you see how many more days you need to work to reach your financial goal.
                                </p>
                                <div className="review__author">
                                    <img src={r.avatar} alt={r.name} />
                                    <div>
                                        <b>{r.name}</b>
                                        <span>{r.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join 100 Companies */}
            <section className="join">
                <div className="container">
                    <div className="join__box">
                        <div className="join__text">
                            <h2>Join 100 Companies who boost their business with Product</h2>
                            <button className="btn btn--white">Get This</button>
                        </div>
                        <img className="join__img" src={screen} alt="Product screen" />
                    </div>
                </div>
            </section>
        </>
    );
}