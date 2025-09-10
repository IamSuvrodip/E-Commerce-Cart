import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Cart from '../pages/Cart'; // Import the new page component
import fetchDummyData from '../api/fetchDummyData';

jest.mock('../api/fetchDummyData');
jest.mock('react-hot-toast', () => ({
  Toaster: () => null,
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe('Cart View Toggle', () => {
  beforeEach(() => {
    fetchDummyData.mockResolvedValue([
      { id: 1, name: "Wireless Headphones", price: 1200, discountPrice: 999, quantity: 1, image: "/images/headphones.jpg", lastUpdated: "2025-09-08T11:00:00Z" }
    ]);
  });

  it('toggles between discounted and original price views', async () => {
    render(<Cart />);
    
    // Wait for the product to be rendered
    const productCard = await screen.findByText('Wireless Headphones');
    expect(productCard).toBeInTheDocument();
    
    // The default view should be discounted price
    expect(screen.getByText('₹999.00')).toBeInTheDocument();

    // Open the filter drawer
    const filterButton = screen.getByRole('button', { name: /Filters/i });
    fireEvent.click(filterButton);

    // Find and click the button to toggle to original price
    const toggleButton = screen.getByRole('button', { name: /Original Price/i });
    fireEvent.click(toggleButton);

    // The view should now show the original price
    expect(screen.getByText('₹1,200.00')).toBeInTheDocument();
  });
});