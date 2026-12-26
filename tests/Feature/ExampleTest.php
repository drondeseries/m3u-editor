<?php

it('redirects from the public root', function () {
    $response = $this->get('/');

    $response->assertRedirect();
});
