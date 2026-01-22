import img from "../assets/mainLogo.png";


const About = () => {
    return (
        <div className="about-section min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-16">
                    <h1 className="text-6xl font-black text-gray-900 tracking-tighter sm:text-7xl">
                        The Story Behind <span className="text-red-600 font-extrabold">BiteBroz</span> 🍽️
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
                        Your trusted food delivery partner, connecting you to the best flavors in your city with speed and care.
                    </p>
                </header>
                <section className="text-center mb-20">
                    <img
                    src={img}
                    alt="BiteBroz Logo"
                    className="rounded-full mx-auto w-48 h-48 mb-8 shadow-xl ring-8 ring-red-100/50 object-cover transform transition duration-500 hover:scale-105"
                        />

                    <h2 className="text-4xl text-gray-800 font-extrabold mb-4">Welcome to <span className="text-red-600">BiteBroz</span></h2>
                    <p className="text-gray-700 text-xl leading-relaxed max-w-4xl mx-auto">
                        <strong className="text-red-600 italic">BiteBroz</strong> is more than just an app; it's a modern food delivery platform designed to eliminate the barrier between your craving and your favorite local restaurants. Founded on a passion for great food and seamless technology, we ensure every meal is delivered with precision, freshness, and a smile.
                    </p>
                </section>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
                    <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-red-500 transform transition duration-500 hover:shadow-red-300/50 hover:-translate-y-1">
                        <div className="text-4xl text-red-600 mb-4">🍽️</div>
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Mission: Redefine Convenience</h3>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            To redefine convenience by delivering restaurant-quality meals with **speed, safety, and simplicity**. We empower local businesses and ensure our customers enjoy authentic, high-quality food experiences without the wait.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-blue-500 transform transition duration-500 hover:shadow-blue-300/50 hover:-translate-y-1">
                        <div className="text-4xl text-blue-600 mb-4">🤝</div> 
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Vision: The Trusted Choice</h3>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            To be the most trusted and loved food delivery service, making **fresh, delicious, and affordable meals** accessible to everyone. We aim to be the connection that brings communities and cuisines closer.
                        </p>
                    </div>
                </div>

                <section className="bg-white rounded-3xl shadow-inner p-12 mb-20">
                    <h3 className="text-4xl font-extrabold text-center text-gray-900 mb-12">What Makes Us Different</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        <div className="p-6 border-l-4 border-red-500 bg-red-50 rounded-xl hover:bg-red-100 transition duration-300">
                            <div className="text-3xl text-red-600 mb-3">🚀</div>
                            <h4 className="font-semibold text-xl text-gray-800 mb-2">Lightning-Fast Delivery</h4>
                            <p className="text-gray-600">Meals arrive hot and fresh, right on time, thanks to our optimized logistics network.</p>
                        </div>
                        
                        <div className="p-6 border-l-4 border-green-500 bg-green-50 rounded-xl hover:bg-green-100 transition duration-300">
                            <div className="text-3xl text-green-600 mb-3">🌿</div>
                            <h4 className="font-semibold text-xl text-gray-800 mb-2">Sustainable Sourcing & Packaging</h4>
                            <p className="text-gray-600">We care for your health and the planet by prioritizing eco-friendly packaging and ethical sourcing.</p>
                        </div>

                        <div className="p-6 border-l-4 border-yellow-500 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition duration-300">
                            <div className="text-3xl text-yellow-600 mb-3">🏘️</div>
                            <h4 className="font-semibold text-xl text-gray-800 mb-2">Local Community Focus</h4>
                            <p className="text-gray-600">Supporting small restaurants and home chefs is at the heart of our operations.</p>
                        </div>
                    </div>
                </section>

                <section className="bg-red-600 text-white rounded-3xl p-10 mb-20">
                    <h3 className="text-3xl font-bold text-center mb-8">Our Journey So Far</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                        <div className="space-y-2">
                            <p className="text-5xl font-extrabold">10k+</p>
                            <p className="text-lg font-light">Happy Customers</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-5xl font-extrabold">500+</p>
                            <p className="text-lg font-light">Partner Restaurants</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-5xl font-extrabold">5+</p>
                            <p className="text-lg font-light">Cities Served</p>
                        </div>
                    </div>
                </section>

                <footer className="text-center pt-10 pb-8 bg-blue-50 rounded-3xl shadow-inner">
                    <h3 className="text-4xl font-extrabold text-gray-800 mb-4">Ready to Taste the Difference? 😋</h3>
                    <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto">
                        Join the thousands who enjoy freshness, speed, and flavor every day. Your next great meal is just a click away.
                    </p>
                    <button
                        className="bg-red-600 hover:bg-red-700 text-white text-xl px-10 py-4 rounded-full font-bold shadow-lg transition duration-300 transform hover:scale-105 hover:shadow-red-500/50"
                    >
                        Explore Our Menu Now
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default About;