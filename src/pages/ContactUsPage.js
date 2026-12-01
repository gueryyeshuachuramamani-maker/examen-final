import ContactTemplate from '../components/templates/ContactTemplate';
import Header from '../components/molecules/Header';
import Illustration from '../components/atoms/Illustration';
import ContactInfo from '../components/organisms/ContactInfo';
export default function ContactUsPage() {
  return <ContactTemplate header={<Header title="Contact Us" onBack={() => {}} />} illustration={<Illustration />} info={<ContactInfo />} />;
}