import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductCard from '../components/ProductCard'; // Import the new component

describe('ProductCard', () => {
  const mockProduct = {
    id: 1,
    name: "Wireless Headphones",
    price: 1200,
    discountPrice: 999,
    quantity: 1,
    image: "/images/headphones.jpg",
    lastUpdated: "30 sec ago"
  };

  it('renders correctly with product data', () => {
    render(<ProductCard product={mockProduct} onCardClick={() => {}} />);
    expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
    expect(screen.getByText('₹999.00')).toBeInTheDocument(); // It should show the discounted price by default as per the assignment description
    expect(screen.getByText('Total: ₹999.00')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Wireless Headphones/i })).toBeInTheDocument();
  });
});