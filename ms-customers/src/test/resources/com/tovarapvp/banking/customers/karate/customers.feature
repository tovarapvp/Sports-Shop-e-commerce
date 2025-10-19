Feature: API Test for Customers

# Assumes ms-clientes runs on this port
  Background:
    * url 'http://localhost:' + karate.properties['server.port']

  Scenario: Create and get a customer

    # 1. Create a new customer
    Given path '/clientes'
    And request { name: 'Juan Perez', password: '1234', gender: 'Male', age: 30, identification: '1234567890', address: 'Evergreen Avenue 123', phone: '0987654321' }
    When method post
    Then status 201

    # Extract the created customer's ID
    And def customerId = response.id

    # 2. Get the created customer using its ID
    Given path '/clientes', customerId
    When method get
    Then status 200
    And match response.name == 'Juan Perez'
    And match response.id == customerId
