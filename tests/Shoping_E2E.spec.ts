import {test,expect} from '@playwright/test';


test("shopping E2E ",async ({page})=>{
// aller sur la page shopping du site pratice automate testing
 await  page.goto('https://practiceautomatedtesting.com/shopping');
// ajouter le premier produit avec data-testid
// await  page.getByTestId('add-to-cart-5').click();
// ajouter le premier produit avec le getByrole
 await page.getByRole('button', {name:'Add to Cart'}).first().click();
 // vérifie le produit 1 est bien ajouté
 const produit5= page.locator('[data-testid="product-5"]');
 await expect(produit5).toContainText('In cart: 1')

 // ajout du second produit 
 await  page.getByTestId('add-to-cart-9').click();
 // vérifie que  le second produit est bien ajouter 
 const produit9= page.locator('[data-testid="product-9"]');
 await expect(produit5).toContainText('In cart: 1');
 // cibler le bouton panier
 const panier = page.getByTestId('cart-button');
 // vérifie qu'il contain les deux items
 await expect(panier).toContainText('2 items');
 // cliquer sur le button panier
 await panier.click();
 // vérifier qu'on est bien sur le panier avec le total des deux produits
 await expect(page.getByText('$102.83')).toBeVisible();
 // remplir le formulaire
 await page.getByTestId('billing-firstname').fill('azerty');
 await page.getByTestId('billing-lastname').fill('azerty');
 await page.getByTestId('billing-email').fill('azerty@aerty.com');
 await page.getByTestId('billing-phone').fill('123456789');
 await page.getByTestId('billing-address').fill('12 rue azerty');
 await page.getByTestId('billing-city').fill('paris');
 await page.getByTestId('billing-zipcode').fill('56000');
 // champ à selection 
 await page.getByTestId('billing-country').selectOption("France");
 // cibler la carte payement
 await page.getByTestId('payment-credit-card').click();
 // remplir les informations de la carte
 await page.getByTestId('card-number').fill('1234567890');
 await page.getByTestId('card-name').fill('azerty');
 await page.getByTestId('card-expiry').fill('12/30');
 await page.getByTestId('card-cvv').fill('123');
 // valider le panier 
 await page.getByTestId('place-order').click();

 // ASSERTION 1: vérifier que le payement à été valider avec le message success 
 //  const payement = page.getByTestId('payment-success');
 //  await expect(payement).toHaveText('Payment Successful!');
 
  //  ASSERTION 2 :vérifier que le payement à été valider avec le boutton download
  const downloadButton = page.getByTestId('download-invoice');
  await expect(downloadButton).toBeVisible();

})