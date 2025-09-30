package com.ecinema.repository;

import com.ecinema.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
public class UserRepositoryTest {

    @Autowired
    private UserRepository userRepository;

    @Test
    public void testFindByEmail() {
        // given
        String email = "test@example.com";
        User user = new User();
        user.setUsername("testuser");
        user.setEmail(email);
        user.setPassword("password");
        user.setFullName("Test User");
        user.setRole(User.Role.USER);
        userRepository.save(user);

        // when
        Optional<User> foundUser = userRepository.findByEmail(email);

        // then
        assertThat(foundUser).isPresent();
        assertThat(foundUser.get().getEmail()).isEqualTo(email);
    }

    @Test
    public void testFindByUsername() {
        // given
        String username = "testuser";
        User user = new User();
        user.setUsername(username);
        user.setEmail("test@example.com");
        user.setPassword("password");
        user.setFullName("Test User");
        user.setRole(User.Role.USER);
        userRepository.save(user);

        // when
        Optional<User> foundUser = userRepository.findByUsername(username);

        // then
        assertThat(foundUser).isPresent();
        assertThat(foundUser.get().getUsername()).isEqualTo(username);
    }

    @Test
    public void testExistsByEmail() {
        // given
        String email = "test@example.com";
        User user = new User();
        user.setUsername("testuser");
        user.setEmail(email);
        user.setPassword("password");
        user.setFullName("Test User");
        user.setRole(User.Role.USER);
        userRepository.save(user);

        // when
        boolean exists = userRepository.existsByEmail(email);

        // then
        assertThat(exists).isTrue();
    }

    @Test
    public void testExistsByUsername() {
        // given
        String username = "testuser";
        User user = new User();
        user.setUsername(username);
        user.setEmail("test@example.com");
        user.setPassword("password");
        user.setFullName("Test User");
        user.setRole(User.Role.USER);
        userRepository.save(user);

        // when
        boolean exists = userRepository.existsByUsername(username);

        // then
        assertThat(exists).isTrue();
    }
}
