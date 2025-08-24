import React from 'react';
    import { Link } from 'react-router-dom';

    const Footer = ({ language }) => {
        const content = {
            fr: {
                about: 'À propos',
                contact: 'Contact',
                privacy: 'Confidentialité',
                terms: 'Conditions',
                rights: 'Tous droits réservés.',
            },
            en: {
                about: 'About Us',
                contact: 'Contact',
                privacy: 'Privacy Policy',
                terms: 'Terms of Service',
                rights: 'All rights reserved.',
            }
        };

        const selectedContent = content[language];

        return (
            <footer className="bg-gray-800 text-white mt-12">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-xl font-bold">AlloArtisan</p>
                        <div className="flex mt-4 md:mt-0 space-x-6">
                            <Link to="#" className="hover:text-purple-400 transition-colors">{selectedContent.about}</Link>
                            <Link to="#" className="hover:text-purple-400 transition-colors">{selectedContent.contact}</Link>
                            <Link to="#" className="hover:text-purple-400 transition-colors">{selectedContent.privacy}</Link>
                            <Link to="#" className="hover:text-purple-400 transition-colors">{selectedContent.terms}</Link>
                        </div>
                    </div>
                    <hr className="my-6 border-gray-700" />
                    <div className="text-center text-gray-400">
                        <p>&copy; {new Date().getFullYear()} AlloArtisan. {selectedContent.rights}</p>
                    </div>
                </div>
            </footer>
        );
    };

    export default Footer;