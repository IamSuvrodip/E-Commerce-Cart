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

describe('Cart Error and Retry', () => {
  it('displays an error message and a retry button on fetch failure', async () => {
    fetchDummyData.mockRejectedValue(new Error('Data fetch failed. Please retry.'));
    
    render(<Cart />);
    
    expect(await screen.findByText('Oops! Something went wrong')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry/i })).toBeInTheDocument();
  });

  it('re-fetches data when the retry button is clicked', async () => {
    fetchDummyData.mockRejectedValueOnce(new Error('Fetch failed.'));
    render(<Cart />);
    
    await screen.findByText('Oops! Something went wrong');

    fetchDummyData.mockResolvedValueOnce([
      { id: 1, name: "Wireless Headphones", price: 1200, discountPrice: 999, quantity: 1, image: "/images/headphones.jpg", lastUpdated: "30 sec ago" }
    ]);

    fireEvent.click(screen.getByRole('button', { name: /Retry/i }));
    
    expect(await screen.findByText('Wireless Headphones')).toBeInTheDocument();
  });
});