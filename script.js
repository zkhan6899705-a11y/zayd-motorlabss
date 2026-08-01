const cars = [

    /* ================= BMW ================= */

    {
        id: 1,
        name: "BMW 3 Series",
        brand: "BMW",
        type: "Sedan",
        price: "₹46.90 Lakh",
        engine: "2.0L Turbo",
        power: "255 HP",
        mileage: "13.02 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 2,
        name: "BMW 5 Series",
        brand: "BMW",
        type: "Sedan",
        price: "₹72.90 Lakh",
        engine: "2.0L Turbo",
        power: "208 HP",
        mileage: "15.01 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 3,
        name: "BMW X1",
        brand: "BMW",
        type: "SUV",
        price: "₹49.50 Lakh",
        engine: "2.0L Turbo",
        power: "204 HP",
        mileage: "16.35 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 4,
        name: "BMW X5",
        brand: "BMW",
        type: "SUV",
        price: "₹97.00 Lakh",
        engine: "3.0L Turbo",
        power: "335 HP",
        mileage: "12.0 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= MERCEDES ================= */

    {
        id: 5,
        name: "Mercedes A-Class",
        brand: "Mercedes",
        type: "Hatchback",
        price: "₹45.80 Lakh",
        engine: "1.3L Turbo",
        power: "163 HP",
        mileage: "17.5 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 6,
        name: "Mercedes C-Class",
        brand: "Mercedes",
        type: "Sedan",
        price: "₹58.60 Lakh",
        engine: "1.5L Turbo",
        power: "204 HP",
        mileage: "16.9 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 7,
        name: "Mercedes E-Class",
        brand: "Mercedes",
        type: "Luxury",
        price: "₹78.50 Lakh",
        engine: "2.0L Turbo",
        power: "197 HP",
        mileage: "16.1 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1618843479619-f3b0a5e9e0a4?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 8,
        name: "Mercedes GLC",
        brand: "Mercedes",
        type: "SUV",
        price: "₹75.90 Lakh",
        engine: "2.0L Turbo",
        power: "258 HP",
        mileage: "14.7 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1618843479619-f3b0a5e9e0a4?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= AUDI ================= */

    {
        id: 9,
        name: "Audi A4",
        brand: "Audi",
        type: "Sedan",
        price: "₹46.02 Lakh",
        engine: "2.0L TFSI",
        power: "190 HP",
        mileage: "17.4 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 10,
        name: "Audi A6",
        brand: "Audi",
        type: "Luxury",
        price: "₹64.09 Lakh",
        engine: "2.0L TFSI",
        power: "245 HP",
        mileage: "14.11 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 11,
        name: "Audi Q3",
        brand: "Audi",
        type: "SUV",
        price: "₹43.81 Lakh",
        engine: "2.0L TFSI",
        power: "190 HP",
        mileage: "14.5 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 12,
        name: "Audi Q5",
        brand: "Audi",
        type: "SUV",
        price: "₹65.18 Lakh",
        engine: "2.0L TFSI",
        power: "249 HP",
        mileage: "13.47 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= TOYOTA ================= */

    {
        id: 13,
        name: "Toyota Glanza",
        brand: "Toyota",
        type: "Hatchback",
        price: "₹6.90 Lakh",
        engine: "1.2L Petrol",
        power: "90 HP",
        mileage: "22.35 km/l",
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 14,
        name: "Toyota Urban Cruiser",
        brand: "Toyota",
        type: "SUV",
        price: "₹8.50 Lakh",
        engine: "1.5L Petrol",
        power: "103 HP",
        mileage: "19.8 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 15,
        name: "Toyota Camry",
        brand: "Toyota",
        type: "Sedan",
        price: "₹48.00 Lakh",
        engine: "2.5L Hybrid",
        power: "227 HP",
        mileage: "25.49 km/l",
        transmission: "Automatic",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 16,
        name: "Toyota Fortuner",
        brand: "Toyota",
        type: "SUV",
        price: "₹33.43 Lakh",
        engine: "2.8L Diesel",
        power: "204 HP",
        mileage: "14.6 km/l",
        transmission: "Automatic",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= HONDA ================= */

    {
        id: 17,
        name: "Honda Amaze",
        brand: "Honda",
        type: "Sedan",
        price: "₹8.00 Lakh",
        engine: "1.2L Petrol",
        power: "90 HP",
        mileage: "18.6 km/l",
        transmission: "CVT",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c4?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 18,
        name: "Honda City",
        brand: "Honda",
        type: "Sedan",
        price: "₹11.82 Lakh",
        engine: "1.5L Petrol",
        power: "121 HP",
        mileage: "17.8 km/l",
        transmission: "CVT",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c4?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 19,
        name: "Honda Elevate",
        brand: "Honda",
        type: "SUV",
        price: "₹11.91 Lakh",
        engine: "1.5L Petrol",
        power: "121 HP",
        mileage: "15.31 km/l",
        transmission: "CVT",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 20,
        name: "Honda CR-V",
        brand: "Honda",
        type: "SUV",
        price: "₹35.00 Lakh",
        engine: "2.0L Hybrid",
        power: "204 HP",
        mileage: "18.0 km/l",
        transmission: "Automatic",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= HYUNDAI ================= */

    {
        id: 21,
        name: "Hyundai i20",
        brand: "Hyundai",
        type: "Hatchback",
        price: "₹7.04 Lakh",
        engine: "1.2L Petrol",
        power: "83 HP",
        mileage: "20.35 km/l",
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 22,
        name: "Hyundai Venue",
        brand: "Hyundai",
        type: "SUV",
        price: "₹7.94 Lakh",
        engine: "1.0L Turbo",
        power: "120 HP",
        mileage: "18.1 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 23,
        name: "Hyundai Creta",
        brand: "Hyundai",
        type: "SUV",
        price: "₹11.11 Lakh",
        engine: "1.5L Turbo",
        power: "160 HP",
        mileage: "18.4 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 24,
        name: "Hyundai Tucson",
        brand: "Hyundai",
        type: "SUV",
        price: "₹29.02 Lakh",
        engine: "2.0L Diesel",
        power: "186 HP",
        mileage: "16.0 km/l",
        transmission: "Automatic",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= TATA ================= */

    {
        id: 25,
        name: "Tata Altroz",
        brand: "Tata",
        type: "Hatchback",
        price: "₹6.89 Lakh",
        engine: "1.2L Petrol",
        power: "88 HP",
        mileage: "19.33 km/l",
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 26,
        name: "Tata Punch",
        brand: "Tata",
        type: "SUV",
        price: "₹6.13 Lakh",
        engine: "1.2L Petrol",
        power: "88 HP",
        mileage: "18.97 km/l",
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 27,
        name: "Tata Nexon",
        brand: "Tata",
        type: "SUV",
        price: "₹8.00 Lakh",
        engine: "1.2L Turbo",
        power: "120 HP",
        mileage: "17.44 km/l",
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 28,
        name: "Tata Harrier",
        brand: "Tata",
        type: "SUV",
        price: "₹14.99 Lakh",
        engine: "2.0L Diesel",
        power: "170 HP",
        mileage: "16.8 km/l",
        transmission: "Automatic",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= MAHINDRA ================= */

    {
        id: 29,
        name: "Mahindra Thar",
        brand: "Mahindra",
        type: "SUV",
        price: "₹11.50 Lakh",
        engine: "2.0L Turbo",
        power: "150 HP",
        mileage: "15.2 km/l",
        transmission: "Manual",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 30,
        name: "Mahindra Scorpio",
        brand: "Mahindra",
        type: "SUV",
        price: "₹13.99 Lakh",
        engine: "2.2L Diesel",
        power: "132 HP",
        mileage: "15.4 km/l",
        transmission: "Manual",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 31,
        name: "Mahindra XUV700",
        brand: "Mahindra",
        type: "SUV",
        price: "₹14.49 Lakh",
        engine: "2.0L Turbo",
        power: "197 HP",
        mileage: "15.0 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 32,
        name: "Mahindra XUV400",
        brand: "Mahindra",
        type: "SUV",
        price: "₹15.49 Lakh",
        engine: "Electric",
        power: "147 HP",
        mileage: "375 km Range",
        transmission: "Automatic",
        fuel: "Electric",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= KIA ================= */

    {
        id: 33,
        name: "Kia Sonet",
        brand: "Kia",
        type: "SUV",
        price: "₹7.99 Lakh",
        engine: "1.0L Turbo",
        power: "120 HP",
        mileage: "18.7 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 34,
        name: "Kia Seltos",
        brand: "Kia",
        type: "SUV",
        price: "₹11.13 Lakh",
        engine: "1.5L Turbo",
        power: "160 HP",
        mileage: "17.9 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 35,
        name: "Kia Carens",
        brand: "Kia",
        type: "SUV",
        price: "₹10.60 Lakh",
        engine: "1.5L Turbo",
        power: "160 HP",
        mileage: "16.5 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 36,
        name: "Kia EV6",
        brand: "Kia",
        type: "Luxury",
        price: "₹60.97 Lakh",
        engine: "Electric",
        power: "229 HP",
        mileage: "528 km Range",
        transmission: "Automatic",
        fuel: "Electric",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= VOLKSWAGEN ================= */

    {
        id: 37,
        name: "Volkswagen Polo",
        brand: "Volkswagen",
        type: "Hatchback",
        price: "₹8.00 Lakh",
        engine: "1.0L Turbo",
        power: "115 HP",
        mileage: "18.2 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 38,
        name: "Volkswagen Virtus",
        brand: "Volkswagen",
        type: "Sedan",
        price: "₹11.56 Lakh",
        engine: "1.5L Turbo",
        power: "150 HP",
        mileage: "19.4 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 39,
        name: "Volkswagen Taigun",
        brand: "Volkswagen",
        type: "SUV",
        price: "₹11.70 Lakh",
        engine: "1.5L Turbo",
        power: "150 HP",
        mileage: "19.0 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= SKODA ================= */

    {
        id: 40,
        name: "Skoda Slavia",
        brand: "Skoda",
        type: "Sedan",
        price: "₹10.69 Lakh",
        engine: "1.5L Turbo",
        power: "150 HP",
        mileage: "19.36 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 41,
        name: "Skoda Kushaq",
        brand: "Skoda",
        type: "SUV",
        price: "₹10.89 Lakh",
        engine: "1.5L Turbo",
        power: "150 HP",
        mileage: "18.6 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 42,
        name: "Skoda Superb",
        brand: "Skoda",
        type: "Luxury",
        price: "₹54.00 Lakh",
        engine: "2.0L Turbo",
        power: "190 HP",
        mileage: "15.1 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= PORSCHE ================= */

    {
        id: 43,
        name: "Porsche 718 Cayman",
        brand: "Porsche",
        type: "Sports",
        price: "₹1.48 Crore",
        engine: "2.0L Turbo",
        power: "300 HP",
        mileage: "9.7 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 44,
        name: "Porsche 911",
        brand: "Porsche",
        type: "Sports",
        price: "₹1.99 Crore",
        engine: "3.0L Twin Turbo",
        power: "394 HP",
        mileage: "9.0 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 45,
        name: "Porsche Cayenne",
        brand: "Porsche",
        type: "Luxury",
        price: "₹1.36 Crore",
        engine: "3.0L Turbo",
        power: "348 HP",
        mileage: "10.8 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= LAMBORGHINI ================= */

    {
        id: 46,
        name: "Lamborghini Huracan",
        brand: "Lamborghini",
        type: "Sports",
        price: "₹3.22 Crore",
        engine: "5.2L V10",
        power: "630 HP",
        mileage: "7.19 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 47,
        name: "Lamborghini Revuelto",
        brand: "Lamborghini",
        type: "Sports",
        price: "₹8.89 Crore",
        engine: "6.5L V12 Hybrid",
        power: "1001 HP",
        mileage: "6.4 km/l",
        transmission: "Automatic",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 48,
        name: "Lamborghini Urus",
        brand: "Lamborghini",
        type: "Luxury",
        price: "₹4.22 Crore",
        engine: "4.0L V8",
        power: "657 HP",
        mileage: "7.8 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= FERRARI ================= */

    {
        id: 49,
        name: "Ferrari Roma",
        brand: "Ferrari",
        type: "Sports",
        price: "₹3.76 Crore",
        engine: "3.9L V8",
        power: "612 HP",
        mileage: "8.9 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 50,
        name: "Ferrari 296 GTB",
        brand: "Ferrari",
        type: "Sports",
        price: "₹5.40 Crore",
        engine: "3.0L V6 Hybrid",
        power: "819 HP",
        mileage: "8.7 km/l",
        transmission: "Automatic",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= LAND ROVER ================= */

    {
        id: 51,
        name: "Range Rover Evoque",
        brand: "Land Rover",
        type: "Luxury",
        price: "₹67.90 Lakh",
        engine: "2.0L Turbo",
        power: "247 HP",
        mileage: "12.0 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 52,
        name: "Range Rover Sport",
        brand: "Land Rover",
        type: "Luxury",
        price: "₹1.64 Crore",
        engine: "3.0L Turbo",
        power: "355 HP",
        mileage: "10.5 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= JEEP ================= */

    {
        id: 53,
        name: "Jeep Compass",
        brand: "Jeep",
        type: "SUV",
        price: "₹18.99 Lakh",
        engine: "2.0L Diesel",
        power: "170 HP",
        mileage: "17.1 km/l",
        transmission: "Automatic",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 54,
        name: "Jeep Meridian",
        brand: "Jeep",
        type: "SUV",
        price: "₹24.99 Lakh",
        engine: "2.0L Diesel",
        power: "170 HP",
        mileage: "16.2 km/l",
        transmission: "Automatic",
        fuel: "Diesel",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= VOLVO ================= */

    {
        id: 55,
        name: "Volvo XC40",
        brand: "Volvo",
        type: "Luxury",
        price: "₹46.40 Lakh",
        engine: "Electric",
        power: "238 HP",
        mileage: "475 km Range",
        transmission: "Automatic",
        fuel: "Electric",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 56,
        name: "Volvo XC60",
        brand: "Volvo",
        type: "Luxury",
        price: "₹68.90 Lakh",
        engine: "2.0L Hybrid",
        power: "250 HP",
        mileage: "15.0 km/l",
        transmission: "Automatic",
        fuel: "Hybrid",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= ROLLS-ROYCE ================= */

    {
        id: 57,
        name: "Rolls-Royce Ghost",
        brand: "Rolls-Royce",
        type: "Luxury",
        price: "₹6.95 Crore",
        engine: "6.75L V12",
        power: "563 HP",
        mileage: "6.3 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 58,
        name: "Rolls-Royce Cullinan",
        brand: "Rolls-Royce",
        type: "Luxury",
        price: "₹6.95 Crore",
        engine: "6.75L V12",
        power: "563 HP",
        mileage: "6.6 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1000&q=85"
    },


    /* ================= JAGUAR ================= */

    {
        id: 59,
        name: "Jaguar F-Pace",
        brand: "Jaguar",
        type: "Luxury",
        price: "₹72.90 Lakh",
        engine: "2.0L Turbo",
        power: "246 HP",
        mileage: "12.9 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
    },

    {
        id: 60,
        name: "Jaguar F-Type",
        brand: "Jaguar",
        type: "Sports",
        price: "₹1.00 Crore",
        engine: "5.0L V8",
        power: "444 HP",
        mileage: "8.5 km/l",
        transmission: "Automatic",
        fuel: "Petrol",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
    }

];