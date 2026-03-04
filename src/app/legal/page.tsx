export default function LegalPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Mentions <span className="gradient-text">Légales</span>
            </h1>
            <div className="gradient-line w-24 mb-8" />

            <div className="prose prose-invert prose-sm max-w-none space-y-8">
                {/* CGV */}
                <section className="glass rounded-2xl p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-white mb-4">Conditions Générales de Vente</h2>
                    <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                        <p>
                            TOPUP TN est une marketplace digitale spécialisée dans la vente de cartes cadeaux,
                            codes d&apos;abonnements et licences numériques en Tunisie.
                        </p>
                        <p>
                            <strong className="text-white">1. Produits :</strong> Tous les produits vendus sont des biens
                            numériques (codes, clés de licence, abonnements). Ils sont livrés par voie électronique
                            (WhatsApp ou email) après confirmation du paiement.
                        </p>
                        <p>
                            <strong className="text-white">2. Prix :</strong> Les prix sont indiqués en Dinars Tunisiens (TND)
                            toutes taxes comprises. Ils peuvent évoluer sans préavis en fonction des taux de change
                            et de la disponibilité des produits.
                        </p>
                        <p>
                            <strong className="text-white">3. Paiement :</strong> Les moyens de paiement acceptés sont D17,
                            e-Dinar et virement bancaire. La commande est validée après réception et vérification
                            du paiement.
                        </p>
                        <p>
                            <strong className="text-white">4. Livraison :</strong> Les codes et licences sont envoyés dans les
                            plus brefs délais après validation du paiement, généralement en quelques minutes
                            pendant les heures de service.
                        </p>
                    </div>
                </section>

                {/* Remboursement */}
                <section className="glass rounded-2xl p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-white mb-4">Politique de Remboursement</h2>
                    <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                        <p>
                            <strong className="text-white">Biens numériques :</strong> En raison de la nature des produits
                            vendus (codes et clés numériques), aucun remboursement n&apos;est possible une fois
                            le code envoyé et utilisé.
                        </p>
                        <p>
                            <strong className="text-white">Codes défectueux :</strong> Si un code reçu ne fonctionne pas,
                            contactez-nous immédiatement via WhatsApp avec la preuve d&apos;erreur. Nous procéderons
                            à un remplacement ou un remboursement dans les 24 heures.
                        </p>
                        <p>
                            <strong className="text-white">Annulation :</strong> Une commande peut être annulée
                            gratuitement tant que le code n&apos;a pas été envoyé. Contactez le support WhatsApp
                            dès que possible.
                        </p>
                    </div>
                </section>

                {/* Confidentialité */}
                <section className="glass rounded-2xl p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-white mb-4">Politique de Confidentialité</h2>
                    <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                        <p>
                            Nous collectons uniquement les informations nécessaires au traitement de vos commandes :
                            nom, email et numéro WhatsApp.
                        </p>
                        <p>
                            Ces données ne sont jamais transmises à des tiers. Elles sont stockées de manière
                            sécurisée et utilisées exclusivement pour communiquer avec vous concernant vos commandes.
                        </p>
                        <p>
                            Vous pouvez demander la suppression de vos données à tout moment en nous contactant
                            via WhatsApp ou email.
                        </p>
                    </div>
                </section>

                {/* Contact */}
                <section className="glass rounded-2xl p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-white mb-4">Contact</h2>
                    <div className="text-muted-foreground text-sm leading-relaxed">
                        <p>Pour toute question, réclamation ou demande, contactez-nous :</p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                            <li>WhatsApp : <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}`} className="text-neon-cyan hover:underline" target="_blank" rel="noopener noreferrer">Cliquez ici</a></li>
                            <li>Email : <a href="mailto:liobrand615@gmail.com" className="text-neon-cyan hover:underline">liobrand615@gmail.com</a></li>
                        </ul>
                    </div>
                </section>
            </div>
        </div>
    );
}
