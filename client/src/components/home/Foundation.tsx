import {
    Target,
    Eye,
    ShieldCheck,
} from "lucide-react";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const Foundation = () => {

    const cards = [

        {
            icon: <Target size={40} />,
            title: "Mission",
            text: "Helping businesses simplify accounting, taxation and compliance."
        },

        {
            icon: <Eye size={40} />,
            title: "Vision",
            text: "To become India's most trusted business consulting partner."
        },

        {
            icon: <ShieldCheck size={40} />,
            title: "Values",
            text: "Integrity, transparency and long-term relationships."
        }

    ];

    return (

        <section className="py-24 bg-white">

            <Container>

                <SectionTitle

                    badge="Our Foundation"

                    title="Driven by Purpose"

                    subtitle="Every business deserves reliable financial guidance and expert compliance support."

                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                    {cards.map((card) => (

                        <div
                            key={card.title}
                            className="rounded-3xl border p-8 shadow-sm hover:shadow-xl transition"
                        >

                            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700">

                                {card.icon}

                            </div>

                            <h3 className="mt-8 text-2xl font-semibold">

                                {card.title}

                            </h3>

                            <p className="mt-4 text-slate-600 leading-8">

                                {card.text}

                            </p>

                        </div>

                    ))}

                </div>

            </Container>

        </section>

    );
};

export default Foundation;